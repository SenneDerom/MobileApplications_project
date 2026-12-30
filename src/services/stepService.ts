import { supabase } from '../lib/supabase';
import type { Step, StepInfo } from '../types/Step';

const STEPS_TABLE = 'steps';
const VISITS_TABLE = 'step_visits';

// step_visits is filtered by row-level security, so the embedded list only holds
// the visit of the logged-in user (or is empty).
const STEP_COLUMNS = 'id, qr_code:code, title, location, step_visits(step_id)';
const STEP_INFO_COLUMNS = 'id, qr_code:code, title, location, information, step_visits(step_id)';

type StepRow = {
  id: number;
  qr_code: string;
  title: string;
  location: string | null;
  step_visits: { step_id: number }[];
};

// The database uses null for an empty value. The app uses undefined, so convert it here.
function toStep(row: StepRow): Step {
  return {
    id: row.id,
    qr_code: row.qr_code,
    title: row.title,
    location: row.location ?? undefined,
    visited: row.step_visits.length > 0,
  };
}

export async function getSteps(): Promise<Step[]> {
  const { data, error } = await supabase
    .from(STEPS_TABLE)
    .select(STEP_COLUMNS)
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Could not load steps: ${error.message}`);
  }

  return data.map(toStep);
}

// Escapes the LIKE wildcards, so "aula_D026" only matches itself.
function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

// Returns undefined when no step has this code. The match ignores case and surrounding spaces,
// so a code typed in by hand also works.
export async function getStepByCode(code: string): Promise<StepInfo | undefined> {
  const { data, error } = await supabase
    .from(STEPS_TABLE)
    .select(STEP_INFO_COLUMNS)
    .ilike('code', escapeLike(code.trim()))
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load step: ${error.message}`);
  }

  if (data === null) return undefined;
  return { ...toStep(data), information: data.information ?? undefined };
}

// Saves that the logged-in user scanned this step. Scanning it again changes nothing.
export async function markStepVisited(stepId: number): Promise<void> {
  const { error } = await supabase
    .from(VISITS_TABLE)
    .upsert({ step_id: stepId }, { onConflict: 'user_id,step_id', ignoreDuplicates: true });

  if (error) {
    throw new Error(`Could not save visit: ${error.message}`);
  }
}

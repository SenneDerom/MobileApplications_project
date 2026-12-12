import { supabase } from '../lib/supabase';
import type { Step, StepInfo } from '../types/Step';

const STEPS_TABLE = 'steps';
const VISITS_TABLE = 'step_visits';

// step_visits is filtered by row-level security, so the embedded list only holds
// the visit of the logged-in user (or is empty).
const STEP_COLUMNS = 'id, qr_code:code, title, location, step_visits(step_id)';

type StepRow = Omit<Step, 'visited'> & { step_visits: { step_id: number }[] };
type StepInfoRow = StepRow & { information: string | null };

function withVisited<T extends StepRow>({ step_visits, ...step }: T): Omit<T, 'step_visits'> & { visited: boolean } {
  return { ...step, visited: step_visits.length > 0 };
}

export async function getSteps(): Promise<Step[]> {
  const { data, error } = await supabase
    .from(STEPS_TABLE)
    .select(STEP_COLUMNS)
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Could not load steps: ${error.message}`);
  }

  return (data as unknown as StepRow[]).map(withVisited);
}

// Escapes the LIKE wildcards, so "aula_D026" only matches itself.
function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

// Returns null when no step has this code. The match ignores case and surrounding spaces,
// so a code typed in by hand also works.
export async function getStepByCode(code: string): Promise<StepInfo | null> {
  const { data, error } = await supabase
    .from(STEPS_TABLE)
    .select(`${STEP_COLUMNS}, information`)
    .ilike('code', escapeLike(code.trim()))
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load step: ${error.message}`);
  }

  return data === null ? null : withVisited(data as unknown as StepInfoRow);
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

import { supabase } from '../lib/supabase';
import type { Step, StepInfo } from '../types/Step';

const STEPS_TABLE = 'steps';

export async function getSteps(): Promise<Step[]> {
  const { data, error } = await supabase
    .from(STEPS_TABLE)
    .select('id, qr_code:code, title, location, visited')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Could not load steps: ${error.message}`);
  }

  return data;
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
    .select('id, qr_code:code, title, location, visited, information')
    .ilike('code', escapeLike(code.trim()))
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load step: ${error.message}`);
  }

  return data;
}

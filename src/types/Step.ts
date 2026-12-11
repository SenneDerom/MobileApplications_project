export interface Step {
  id: number;
  qr_code: string;
  title: string;
  location: string;
  visited: boolean;
}

export interface StepInfo extends Step {
  information: string | null;
}

export interface Step {
  id: number;
  qr_code: string;
  title: string;
  // Missing for stops without a room number, such as the restaurant.
  location?: string;
  visited: boolean;
}

export interface StepInfo extends Step {
  information?: string;
}

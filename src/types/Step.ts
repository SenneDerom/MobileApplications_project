export interface Step {
  id: number;
  qr_code: string;
  title: string;
  // null for stops without a room number, such as the restaurant.
  location: string | null;
  visited: boolean;
}

export interface StepInfo extends Step {
  information: string | null;
}

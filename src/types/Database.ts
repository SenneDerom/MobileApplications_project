// The tables and functions in Supabase that the app uses. The Supabase client reads these types,
// so a query on a wrong column, or a forgotten empty value, is a compile error.
// Use "type" here: the Supabase client does not accept an "interface".

type StepsRow = {
  id: number;
  code: string;
  title: string;
  // Empty for stops without a room number, such as the restaurant.
  location: string | null;
  information: string | null;
};

type StepVisitsRow = {
  user_id: string;
  step_id: number;
  visited_at: string;
};

export type Database = {
  public: {
    Tables: {
      steps: {
        Row: StepsRow;
        Insert: Partial<StepsRow>;
        Update: Partial<StepsRow>;
        Relationships: [];
      };
      step_visits: {
        Row: StepVisitsRow;
        // The database fills in the user and the time.
        Insert: { step_id: number };
        Update: Partial<StepVisitsRow>;
        Relationships: [
          {
            foreignKeyName: 'step_visits_step_id_fkey';
            columns: ['step_id'];
            isOneToOne: false;
            referencedRelation: 'steps';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, { Row: Record<string, unknown>; Relationships: [] }>;
    Functions: {
      delete_own_account: { Args: Record<string, unknown>; Returns: undefined };
    };
  };
};

// The tokens stay in secure storage (managed by the Supabase client), not in app state.
export interface User {
  id: string;
  email: string;
  name: string;
}

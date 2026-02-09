export type FieldState = Record<string, { value?: string; error?: string }>;

export type Response = {
  ok: true;
  redirectUrl?: string;
  message?: string;
  fields?: FieldState;
} | {
  ok: false;
  error: string;
  fields?: FieldState;
};

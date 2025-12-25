export type Response = {
  ok: true;
  redirectUrl?: string
} | {
  ok: false;
  error: string
};

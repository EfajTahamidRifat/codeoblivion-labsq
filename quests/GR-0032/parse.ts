// DELETE THIS LINE TO START
export type User = { name: string; age: number; email?: string; address: { city: string } };
export type Result = { ok: true; value: User } | { ok: false; field: string };

export function parseUser(input: unknown): Result {
  throw new Error("Write me");
}

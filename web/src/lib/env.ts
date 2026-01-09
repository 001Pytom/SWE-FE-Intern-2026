export type SafeDepEnv = {
  apiKey?: string;
  tenantId?: string;
  baseUrl: string;
};

export function getSafeDepEnv(): SafeDepEnv {
  return {
    apiKey: process.env.SAFEDEP_API_KEY?.trim(),
    tenantId: process.env.SAFEDEP_TENANT_ID?.trim(),
    baseUrl: process.env.SAFEDEP_API_BASE_URL?.trim() || "https://api.safedep.io",
  };
}

export function assertSafeDepEnv(
  env: SafeDepEnv
): asserts env is SafeDepEnv & { apiKey: string; tenantId: string } {
  if (!env.apiKey) throw new Error("SAFEDEP_API_KEY is required");
  if (!env.tenantId) throw new Error("SAFEDEP_TENANT_ID is required");
}
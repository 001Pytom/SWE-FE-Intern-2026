import "server-only";

import { createPromiseClient, type Interceptor } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-node";

import { InsightService} from "@buf/safedep_api.connectrpc_es/safedep/services/insights/v2/insights_connect.js";
import { MalwareAnalysisService } from "@buf/safedep_api.connectrpc_es/safedep/services/malysis/v1/malysis_connect.js";

import { getSafeDepEnv, assertSafeDepEnv } from "@/lib/env";

function authenticationInterceptor(token: string, tenant: string): Interceptor {
  return (next) => async (req) => {
    // Match the reference clients exactly:
    req.header.set("authorization", token);
    req.header.set("x-tenant-id", tenant);
    return await next(req);
  };
}

export function getSafeDepClients() {
  const env = getSafeDepEnv();
  assertSafeDepEnv(env);

  const transport = createConnectTransport({
    baseUrl: env.baseUrl,
    httpVersion: "1.1",
    interceptors: [authenticationInterceptor(env.apiKey, env.tenantId)],
  });

  return {
    insights: createPromiseClient(InsightService, transport),
    malysis: createPromiseClient(MalwareAnalysisService, transport),
  };
}

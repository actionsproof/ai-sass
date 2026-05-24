/**
 * apiService.ts - Client-side utilities for calling Masidy full-stack backend APIs.
 * Includes helpers for AI code generation, billing checkout, custom domain registry systems,
 * and live container diagnostic telemetry stats.
 */

export interface DomainSearchResult {
  domain: string;
  available: boolean;
  price: string;
  tld: string;
}

export interface DiagnosticsMetrics {
  systemStatus: string;
  metrics: {
    cpuUsage: number;
    memoryUsage: number;
    databaseLatency: number;
    cacheHitRatio: number;
    activeTcppipes: number;
  };
  sandbox: {
    microvmsActive: number;
    uptimeSeconds: number;
  };
}

export interface AIGeneratedResponse {
  success: boolean;
  creditsLeft: number;
  explanation: string;
  files: Record<string, string>;
  taskAdded?: string;
  error?: string;
  outOfCredits?: boolean;
}

/**
 * Fetch the active real-time AI credits balance from the backend ledger.
 */
export async function fetchCreditsBalance(): Promise<number> {
  try {
    const res = await fetch("/api/credits/balance");
    if (res.ok) {
      const data = await res.json();
      return data.credits;
    }
  } catch (err) {
    console.error("Failed to fetch credits balance:", err);
  }
  return 300; // Client-side fallback if server fails
}

/**
 * Deduct a credit on the server for an active AI session turn.
 */
export async function deductCredit(amount: number = 1): Promise<number | null> {
  try {
    const res = await fetch("/api/credits/spend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.credits;
    }
  } catch (err) {
    console.error("Failed to deduct credits:", err);
  }
  return null;
}

/**
 * Trigger a secure payments checkout redirection stream for replenishing credits.
 */
export async function checkoutCreditsPack(priceId: string, packAmount: number): Promise<string | null> {
  try {
    const res = await fetch("/api/payments/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId, packAmount, type: "credits_pack" }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.url;
    }
  } catch (err) {
    console.error("Failed to initialize billing session:", err);
  }
  return null;
}

/**
 * Add credits manually following a successful simulated transaction.
 */
export async function addCreditsServer(amount: number): Promise<number | null> {
  try {
    const res = await fetch("/api/credits/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.credits;
    }
  } catch (err) {
    console.error("Failed to increment user credits on server:", err);
  }
  return null;
}

/**
 * Query registry domains programmatically through the Vercel-backed search routes.
 */
export async function searchDomainName(query: string): Promise<DomainSearchResult[]> {
  try {
    const res = await fetch("/api/domains/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.results;
    }
  } catch (err) {
    console.error("Domain search lookup failed:", err);
  }
  return [];
}

/**
 * Purchase and connect a domain under the Masidy enterprise network wrapper.
 */
export async function purchaseAndRegisterDomain(domain: string, projectId: string): Promise<boolean> {
  try {
    const res = await fetch("/api/domains/buy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain, projectId }),
    });
    if (res.ok) {
      const data = await res.json();
      console.log(data.message);
      return true;
    }
  } catch (err) {
    console.error("Domain purchase flow failed:", err);
  }
  return false;
}

/**
 * Fetch container performance stats, database load, and active edge cache Hit ratios.
 */
export async function fetchTelemetryMetrics(): Promise<DiagnosticsMetrics | null> {
  try {
    const res = await fetch("/api/diagnostics/metrics");
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Telemetry query failed:", err);
  }
  return null;
}

/**
 * Call the core AI agent builder to process user code generation requests.
 */
export async function generateCodeWithAI(prompt: string, filesContext?: Record<string, string>): Promise<AIGeneratedResponse> {
  try {
    const res = await fetch("/api/prompt/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, filesContext }),
    });
    if (res.ok) {
      return await res.json();
    } else {
      const errData = await res.json();
      return {
        success: false,
        creditsLeft: 0,
        explanation: errData.error || "Generation query failed.",
        files: {},
        error: errData.error,
        outOfCredits: errData.outOfCredits,
      };
    }
  } catch (err) {
    console.error("Generate code connection error:", err);
    return {
      success: false,
      creditsLeft: 0,
      explanation: "Backend connection timed out. Please verify your Sandbox terminal instance is running.",
      files: {},
    };
  }
}

/**
 * Fetch users table rows directly from the backend (connected to live PostgreSQL).
 */
export async function fetchUsersTable(): Promise<any[]> {
  try {
    const res = await fetch("/api/database/users");
    if (res.ok) {
      const data = await res.json();
      return data.rows || [];
    }
  } catch (err) {
    console.error("fetchUsersTable failed:", err);
  }
  return [];
}

/**
 * Fetch subscriptions table rows directly from the backend (connected to live PostgreSQL).
 */
export async function fetchSubscriptionsTable(): Promise<any[]> {
  try {
    const res = await fetch("/api/database/subscriptions");
    if (res.ok) {
      const data = await res.json();
      return data.rows || [];
    }
  } catch (err) {
    console.error("fetchSubscriptionsTable failed:", err);
  }
  return [];
}

import { CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

function backendOrigin(): string {
  const raw =
    process.env.BACKEND_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://127.0.0.1:8000";
  return raw.replace(/\/$/, "");
}

type HealthResult =
  | { ready: true }
  | { ready: false; reason: "unreachable" | "http_error" | "unexpected_body"; detail?: string };

async function checkBackend(): Promise<{ result: HealthResult; healthUrl: string }> {
  const origin = backendOrigin();
  const healthUrl = `${origin}/health`;

  let res: Response;
  try {
    res = await fetch(healthUrl, { cache: "no-store" });
  } catch (e) {
    return {
      result: {
        ready: false,
        reason: "unreachable",
        detail: e instanceof Error ? e.message : undefined,
      },
      healthUrl,
    };
  }

  if (!res.ok) {
    return {
      result: { ready: false, reason: "http_error", detail: String(res.status) },
      healthUrl,
    };
  }

  try {
    const data: unknown = await res.json();
    if (
      data &&
      typeof data === "object" &&
      "status" in data &&
      (data as { status: unknown }).status === "ok"
    ) {
      return { result: { ready: true }, healthUrl };
    }
  } catch {
    return { result: { ready: false, reason: "unexpected_body" }, healthUrl };
  }

  return { result: { ready: false, reason: "unexpected_body" }, healthUrl };
}

export default async function HealthPage() {
  const { result, healthUrl } = await checkBackend();
  const showUrl = process.env.NODE_ENV === "development";

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 p-8">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        {result.ready ? (
          <>
            <CheckCircle2
              className="size-14 text-emerald-600 dark:text-emerald-400"
              aria-hidden
            />
            <div className="space-y-2">
              <h1 className="text-lg font-medium tracking-tight">Backend is ready</h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The API responded with a healthy status and is ready to accept requests.
              </p>
            </div>
          </>
        ) : (
          <>
            <XCircle className="size-14 text-destructive" aria-hidden />
            <div className="space-y-2">
              <h1 className="text-lg font-medium tracking-tight">Backend is not ready</h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {result.reason === "unreachable" &&
                  "The frontend could not reach the API. Check that the backend is running and that BACKEND_URL (or NEXT_PUBLIC_API_URL) points to it."}
                {result.reason === "http_error" &&
                  `The API returned an error status (${result.detail ?? "unknown"}).`}
                {result.reason === "unexpected_body" &&
                  "The API responded, but the payload did not look like a successful health check."}
              </p>
              {result.detail && result.reason === "unreachable" ? (
                <p className="font-mono text-xs text-muted-foreground">{result.detail}</p>
              ) : null}
            </div>
          </>
        )}
        {showUrl ? (
          <p className="max-w-full break-all font-mono text-xs text-muted-foreground">
            Checked: {healthUrl}
          </p>
        ) : null}
      </div>
      <Button variant="outline" size="sm" asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}

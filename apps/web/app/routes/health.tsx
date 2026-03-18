import { Link } from "react-router";

import { Button } from "~/components/ui/button";

import { useHealth } from "@/hooks/use-health";

export default function HealthRoute() {
  const healthQuery = useHealth();

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <section className="flex w-full max-w-lg flex-col gap-4 border border-border bg-card p-6 text-card-foreground shadow-sm">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Frontend health route</p>
          <h1 className="text-2xl font-medium">API health status</h1>
        </div>

        {healthQuery.isPending ? <p>Loading health status…</p> : null}

        {healthQuery.isError ? (
          <p className="text-destructive">
            Unable to reach the API yet: {healthQuery.error.message}
          </p>
        ) : null}

        {healthQuery.data ? (
          <dl className="grid gap-2 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">status</dt>
              <dd className="font-medium">{healthQuery.data.status}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">db</dt>
              <dd className="font-medium">{healthQuery.data.db ?? "unknown"}</dd>
            </div>
          </dl>
        ) : null}

        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={() => healthQuery.refetch()}>
            Retry
          </Button>
          <Button asChild>
            <Link to="/">Back home</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}

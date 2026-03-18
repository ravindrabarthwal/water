import { Link } from "react-router";

import { Button } from "~/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="flex max-w-lg min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="text-xl font-medium">Water frontend is ready.</h1>
          <p>
            This app was scaffolded by the shadcn React Router CLI and adapted to the monorepo
            harness.
          </p>
          <p>
            React Query, Zustand, and the API helper are wired so Task 8 can connect the full stack.
          </p>
          <Button asChild className="mt-2">
            <Link to="/health">Open health check</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

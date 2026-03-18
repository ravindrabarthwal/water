import { useQuery } from "@tanstack/react-query";
import { HealthResponseSchema } from "@water/shared";

import { apiRequest } from "@/lib/api";

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: () => apiRequest("/health", HealthResponseSchema),
  });
}

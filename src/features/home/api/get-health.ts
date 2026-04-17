import { http } from "@/lib/http";

export type HealthResponse = {
  status: string;
  timestamp: string;
};

export async function getHealth() {
  const { data } = await http.get<HealthResponse>("/health");
  return data;
}

import { createFileRoute } from "@tanstack/react-router";
import { handleGardenIdeas } from "@/lib/garden-ideas.server";

export const Route = createFileRoute("/api/garden-ideas")({
  server: { handlers: { POST: ({ request }) => handleGardenIdeas(request) } },
});

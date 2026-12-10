import { createFileRoute } from "@tanstack/react-router";
import { FxPlayer } from "@/fx/player";
export const Route = createFileRoute("/fx")({
  staticData: { sitemap: false },
  ssr: false,
  component: FxPlayer,
});

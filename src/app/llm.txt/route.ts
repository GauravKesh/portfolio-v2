import { buildMarkdownResponse, generateLlmsTxt } from "@/lib/llms";

export const dynamic = "force-dynamic";

export function GET() {
  return buildMarkdownResponse(generateLlmsTxt());
}

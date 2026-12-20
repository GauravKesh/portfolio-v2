import { buildMarkdownResponse, generateLlmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return buildMarkdownResponse(generateLlmsTxt());
}

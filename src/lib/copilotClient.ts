import { join } from "node:path";
import { CopilotClient, RuntimeConnection } from "@github/copilot-sdk";

const copilotCliPath = join(
  process.cwd(),
  "node_modules",
  "@github",
  "copilot",
  "npm-loader.js",
);

export function createCopilotClient(): CopilotClient {
  return new CopilotClient({
    connection: RuntimeConnection.forStdio({ path: copilotCliPath }),
  });
}

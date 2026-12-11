// SPDX-FileCopyrightText: 2026 Deutsche Telekom AG
//
// SPDX-License-Identifier: Apache-2.0

import { PATCHES } from "./src/patches"

export const config = {
  packageName: "@telekom/opencode-cli",
  npmScope: "@telekom",
  installKind: "npm" as const,
  defaultAieRef: "v2.4.4-aie",
  packageDir: "packages/cli",
  targetBranch: "aie-v2",
  markers: [
    "@telekom/opencode-cli/vite-host",
    "@telekom/opencode-cli#typecheck:tsc",
    "publish-github-aie",
    "AIE fork",
  ],
  securityAllowlistHosts: [
    "plugins.ai.t-systems.net",
    "llm-server.llmhub.t-systems.net",
    "llmops.telekom.de",
  ],
  patches: PATCHES,
}

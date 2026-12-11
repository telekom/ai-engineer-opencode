// SPDX-FileCopyrightText: 2026 Deutsche Telekom AG
//
// SPDX-License-Identifier: Apache-2.0

// Product delta lives on the last shipped *-aie tag (v2.4.4-aie), branch aie-v2.
// Pristine tags are fetched from anomalyco/opencode. bun.lock is not a patch:
// the engine discards lockfile edits after re-apply.
export const PATCHES = [
  {
    id: "github-aie-workflows",
    title: "AIE package, release, and upstream-sync workflows",
    strategy: "add",
    intent:
      "Keep the AIE GitHub workflows. aie-package.yml publishes @telekom/* packages (v*-aie and v*-test to npmjs.com, aie-v2 prereleases to GitHub Packages) by running packages/cli/script/publish-github-aie.ts. aie-publish.yml creates the GitHub Release UI for v*-aie tags. aie-sync-upstream-releases.yml opens a PR from anomalyco/opencode releases onto aie (v1) or aie-v2. Do not create a vX.Y.Z-aie tag from the fork-sync job.",
    targets: [
      ".github/workflows/aie-package.yml",
      ".github/workflows/aie-publish.yml",
      ".github/workflows/aie-sync-upstream-releases.yml",
    ],
    verify: [
      { pattern: "publish-github-aie", path: ".github/workflows/aie-package.yml" },
      { pattern: "v*-aie", path: ".github/workflows/aie-publish.yml" },
      { pattern: "UPSTREAM_REPO: anomalyco/opencode", path: ".github/workflows/aie-sync-upstream-releases.yml" },
    ],
  },
  {
    id: "reuse-compliance",
    title: "REUSE, code of conduct, and ORT config",
    strategy: "add",
    intent:
      "Copy the Deutsche Telekom OSPO files that do not exist upstream: REUSE.toml, LICENSES/, CODE_OF_CONDUCT.md, .ort.yml, and the REUSE compliance workflow. Do not rewrite upstream license headers.",
    targets: [
      ".github/workflows/reuse-compliance.yml",
      "REUSE.toml",
      "CODE_OF_CONDUCT.md",
      ".ort.yml",
      "LICENSES/Apache-2.0.txt",
      "LICENSES/CC-BY-4.0.txt",
      "LICENSES/CC0-1.0.txt",
      "LICENSES/MIT.txt",
    ],
    verify: [
      { pattern: "REUSE Compliance Check", path: ".github/workflows/reuse-compliance.yml" },
      { pattern: 'SPDX-PackageName = "opencode"', path: "REUSE.toml" },
      { pattern: "Contributor Covenant", path: "CODE_OF_CONDUCT.md" },
      { pattern: "OSS Review Toolkit", path: ".ort.yml" },
      { pattern: "Apache License", path: "LICENSES/Apache-2.0.txt" },
    ],
  },
  {
    id: "fork-readme",
    title: "Fork README with @telekom install instructions",
    strategy: "modify",
    intent:
      "Replace the upstream README with the AIE fork README. Installation is `npm install -g @telekom/opencode-cli`, and auth points at plugins.ai.t-systems.net/opencode-v2. Keep the link to the official upstream README.",
    targets: ["README.md"],
    verify: [
      { pattern: "npm install -g @telekom/opencode-cli", path: "README.md" },
      { pattern: "plugins.ai.t-systems.net/opencode-v2", path: "README.md" },
    ],
  },
  {
    id: "fork-maintenance-doc",
    title: "AIE fork maintenance log",
    strategy: "add",
    intent: "Copy AIE_FORK_MAINTENANCE.md from the last shipped AIE tag. This file does not exist upstream.",
    targets: ["AIE_FORK_MAINTENANCE.md"],
    verify: [{ pattern: "all AIE changes live on the", path: "AIE_FORK_MAINTENANCE.md" }],
  },
  {
    id: "drop-upstream-community-docs",
    title: "Remove upstream contributing and security docs",
    strategy: "removal",
    intent:
      "Delete CONTRIBUTING.md and SECURITY.md. They describe the upstream project's process and do not apply to this fork. Do not replace them with stubs.",
    targets: ["CONTRIBUTING.md", "SECURITY.md"],
    verify: [
      { pattern: "Contributing to OpenCode", path: "CONTRIBUTING.md", expect: "absent" },
      { pattern: "We do not accept AI generated security reports", path: "SECURITY.md", expect: "absent" },
    ],
  },
  {
    id: "gitignore-spdx",
    title: "SPDX header on .gitignore",
    strategy: "modify",
    intent: "Keep the SPDX header at the top of .gitignore. Leave the ignore rules as they are on the last AIE tag.",
    targets: [".gitignore"],
    verify: [{ pattern: "SPDX-FileCopyrightText: 2023 Deutsche Telekom AG", path: ".gitignore" }],
  },
  {
    id: "publish-github-aie",
    title: "Publish @telekom packages to GitHub Packages and npm",
    strategy: "add",
    intent:
      "Copy packages/cli/script/publish-github-aie.ts from the last AIE tag. It republishes built platform tarballs under the @telekom scope. This file does not exist upstream.",
    targets: ["packages/cli/script/publish-github-aie.ts"],
    verify: [{ pattern: 'const LAUNCHER = "@telekom/opencode-cli"', path: "packages/cli/script/publish-github-aie.ts" }],
  },
  {
    id: "cli-package-identity",
    title: "CLI package name and repository",
    strategy: "modify",
    intent:
      'In packages/cli/package.json set name to "@telekom/opencode-cli", point repository.url at git+https://github.com/telekom/ai-engineer-opencode.git, and keep pack:docker paths on dist/opencode-cli-linux-*-musl. Leave the rest of the manifest aligned with current upstream.',
    targets: ["packages/cli/package.json"],
    verify: [
      { pattern: '"name": "@telekom/opencode-cli"', path: "packages/cli/package.json" },
      {
        pattern: '"url": "git+https://github.com/telekom/ai-engineer-opencode.git"',
        path: "packages/cli/package.json",
      },
    ],
  },
  {
    id: "dev-vite-host",
    title: "Dev tooling imports @telekom/opencode-cli/vite-host",
    strategy: "modify",
    intent:
      'Replace @opencode/cli/vite-host with @telekom/opencode-cli/vite-host in the CLI dev entry, refresh, route, and tui files. Do not rename other @opencode imports.',
    targets: [
      "packages/cli/dev/entry.ts",
      "packages/cli/dev/refresh.ts",
      "packages/cli/dev/route.tsx",
      "packages/cli/dev/tui.ts",
    ],
    verify: [
      { pattern: "@telekom/opencode-cli/vite-host", path: "packages/cli/dev/entry.ts" },
      { pattern: "@telekom/opencode-cli/vite-host", path: "packages/cli/dev/refresh.ts" },
      { pattern: "@telekom/opencode-cli/vite-host", path: "packages/cli/dev/route.tsx" },
      { pattern: "@telekom/opencode-cli/vite-host", path: "packages/cli/dev/tui.ts" },
    ],
  },
  {
    id: "cli-build-scope",
    title: "Platform package names use @telekom/opencode-cli",
    strategy: "modify",
    intent:
      'In build.ts, name directories with target.replace(binary, "opencode-cli") and publish them as @telekom/${name} with repository git+https://github.com/telekom/ai-engineer-opencode.git. In build-node.ts, use opencode-cli-node- directory names and the same @telekom scope and repository URL. Keep upstream build behavior otherwise.',
    targets: ["packages/cli/script/build.ts", "packages/cli/script/build-node.ts"],
    verify: [
      { pattern: 'target.replace(binary, "opencode-cli")', path: "packages/cli/script/build.ts" },
      {
        pattern: 'url: "git+https://github.com/telekom/ai-engineer-opencode.git"',
        path: "packages/cli/script/build.ts",
      },
      { pattern: "building opencode-cli-node-", path: "packages/cli/script/build-node.ts" },
      {
        pattern: 'url: "git+https://github.com/telekom/ai-engineer-opencode.git"',
        path: "packages/cli/script/build-node.ts",
      },
    ],
  },
  {
    id: "cli-pack-scope",
    title: "Pack tarballs under @telekom and ship the fork README",
    strategy: "modify",
    intent:
      'In pack.ts set packagePrefix to "@telekom/opencode-cli-" and the node package to "@telekom/opencode-cli-node". Replace "@opencode/" path stripping with "@telekom/". Copy the repository README.md into each packed directory. Set the packed repository URL to git+https://github.com/telekom/ai-engineer-opencode.git.',
    targets: ["packages/cli/script/pack.ts"],
    verify: [
      { pattern: 'packagePrefix: "@telekom/opencode-cli-"', path: "packages/cli/script/pack.ts" },
      { pattern: 'name: "@telekom/opencode-cli-node"', path: "packages/cli/script/pack.ts" },
      { pattern: 'Bun.write(path.join(directory, "README.md"), readme)', path: "packages/cli/script/pack.ts" },
    ],
  },
  {
    id: "cli-binary-scope",
    title: "Resolve binaries installed under @telekom",
    strategy: "modify",
    intent:
      'In findBinary(), after the unscoped node_modules lookup, also look up path.join(modules, "@telekom", name, "bin", binary) and return it when the file exists. Keep the unscoped lookup.',
    targets: ["packages/cli/bin/opencode.cjs"],
    verify: [
      {
        pattern: 'path.join(modules, "@telekom", name, "bin", binary)',
        path: "packages/cli/bin/opencode.cjs",
      },
    ],
  },
  {
    id: "updater-registry",
    title: "AIE installs update from the npm registry",
    strategy: "modify",
    intent:
      "Accept @telekom/opencode-cli and @telekom/opencode-cli-node as installed packages in updater.ts. When the installed package starts with @telekom/ and the method is not brew or winget, resolve the latest version with npm view <package>@<channel> version instead of the official update service. Keep the upstream update path for other installs. Update updater-install.test.ts so the AIE fixture uses @telekom/opencode-cli.",
    targets: ["packages/cli/src/services/updater.ts", "packages/cli/test/updater-install.test.ts"],
    verify: [
      {
        pattern: "The official update service only describes upstream packages",
        path: "packages/cli/src/services/updater.ts",
      },
      {
        pattern: 'startsWith("@telekom/")',
        path: "packages/cli/src/services/updater.ts",
      },
      { pattern: "@telekom/opencode-cli@2.3.4", path: "packages/cli/test/updater-install.test.ts" },
    ],
  },
  {
    id: "desktop-cli-packages",
    title: "Desktop CLI package names",
    strategy: "modify",
    intent:
      'In packages/desktop/script/utils.ts, CLI_BINARIES packages are @telekom/opencode-cli-* and directory names strip the "@telekom/" prefix. Do not change unrelated desktop packaging.',
    targets: ["packages/desktop/script/utils.ts"],
    verify: [
      { pattern: '"@telekom/opencode-cli-darwin-arm64"', path: "packages/desktop/script/utils.ts" },
      { pattern: 'cli.package.replace("@telekom/", "")', path: "packages/desktop/script/utils.ts" },
    ],
  },
  {
    id: "remote-cli-registry",
    title: "Remote CLI archives use @telekom/opencode-cli",
    strategy: "modify",
    intent:
      "Point the SSH remote CLI tarball URL at registry.npmjs.org/@telekom/opencode-cli-${target} and the opencode-cli-${target} filename. Update the bootstrap test URL to the @telekom/opencode-cli-linux-x64-baseline-musl tarball.",
    targets: ["packages/gui-plugins/src/ssh/remote-cli.ts", "packages/gui-plugins/src/ssh/bootstrap.test.ts"],
    verify: [
      {
        pattern: "registry.npmjs.org/@telekom/opencode-cli-${target}",
        path: "packages/gui-plugins/src/ssh/remote-cli.ts",
      },
      {
        pattern: "@telekom/opencode-cli-linux-x64-baseline-musl",
        path: "packages/gui-plugins/src/ssh/bootstrap.test.ts",
      },
    ],
  },
  {
    id: "turbo-typecheck",
    title: "Turbo typecheck task follows the renamed CLI package",
    strategy: "modify",
    intent:
      'In turbo.json rename the task key @opencode/cli#typecheck:tsc to @telekom/opencode-cli#typecheck:tsc. Leave its dependsOn list unchanged.',
    targets: ["turbo.json"],
    verify: [{ pattern: '"@telekom/opencode-cli#typecheck:tsc"', path: "turbo.json" }],
  },
  {
    id: "release-dist-paths",
    title: "Release workflow uses opencode-cli dist directories",
    strategy: "modify",
    intent:
      "In .github/workflows/release.yml, catalog-smoke paths use packages/cli/dist/opencode-cli-linux-x64 and packages/cli/dist/node/opencode-cli-node-$OPENCODE_TARGET. Do not change release signing or publish jobs.",
    targets: [".github/workflows/release.yml"],
    verify: [
      {
        pattern: "packages/cli/dist/opencode-cli-linux-x64/bin/opencode",
        path: ".github/workflows/release.yml",
      },
      {
        pattern: "packages/cli/dist/node/opencode-cli-node-$OPENCODE_TARGET/bin/opencode2-node$EXE",
        path: ".github/workflows/release.yml",
      },
    ],
  },
  {
    id: "release-no-pr-triggers",
    title: "Release workflows do not run on pull requests",
    strategy: "modify",
    intent:
      "Remove the pull_request trigger from release-cli-rs.yml and release-process-daemon.yml so upstream-release PRs do not run those build matrices. Keep the tag push and workflow_dispatch triggers. Leave the comment that starts with 'AIE fork:'.",
    targets: [".github/workflows/release-cli-rs.yml", ".github/workflows/release-process-daemon.yml"],
    verify: [
      { pattern: "AIE fork", path: ".github/workflows/release-cli-rs.yml" },
      { pattern: "pull_request:", path: ".github/workflows/release-cli-rs.yml", expect: "absent" },
      { pattern: "AIE fork", path: ".github/workflows/release-process-daemon.yml" },
      { pattern: "pull_request:", path: ".github/workflows/release-process-daemon.yml", expect: "absent" },
    ],
  },
]

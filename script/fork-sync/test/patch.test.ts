// SPDX-FileCopyrightText: 2026 Deutsche Telekom AG
//
// SPDX-License-Identifier: Apache-2.0

import { expect, test } from "bun:test"
import { config } from "../config"
import { PATCHES } from "../src/patches"

test("catalog patches are unique and well-formed", () => {
  expect(new Set(PATCHES.map((p) => p.id)).size).toBe(PATCHES.length)
  expect(config.patches.length).toBe(PATCHES.length)
  expect(config.packageName).toBe("@telekom/opencode-cli")
  expect(config.npmScope).toBe("@telekom")
  expect(config.installKind).toBe("npm")
  expect(config.defaultAieRef).toBe("v2.4.4-aie")
  expect(config.targetBranch).toBe("aie-v2")
  for (const p of PATCHES) {
    expect(p.id.length).toBeGreaterThan(0)
    expect(["add", "modify", "removal"]).toContain(p.strategy)
    expect(p.targets.length).toBeGreaterThan(0)
    expect(p.verify.length).toBeGreaterThan(0)
  }
})

test("upstream community docs are removed, not rewritten", () => {
  const drop = PATCHES.find((p) => p.id === "drop-upstream-community-docs")
  expect(drop?.strategy).toBe("removal")
  expect(drop?.targets).toEqual(["CONTRIBUTING.md", "SECURITY.md"])
  expect(drop?.verify.every((v) => v.expect === "absent")).toBe(true)
})

test("every catalog marker is owned by at least one patch", () => {
  for (const marker of config.markers) {
    const owned = PATCHES.some(
      (p) => p.targets.some((t) => t.includes(marker)) || p.verify.some((v) => v.pattern.includes(marker)),
    )
    expect(owned, `marker ${marker} has no owning patch`).toBe(true)
  }
})

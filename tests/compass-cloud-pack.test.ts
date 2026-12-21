import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const packRoot = "packs/compass";
const manifestPath = join(packRoot, "compass-pack.json");

type Manifest = {
  schemaVersion: number;
  id: string;
  version: string;
  sdkCompatibility: string;
  requiredHostCapabilities: string[];
  skills: Array<{ id: string; path: string; enabledByDefault?: boolean }>;
};

function manifest(): Manifest {
  return JSON.parse(readFileSync(manifestPath, "utf8")) as Manifest;
}

function filesBelow(path: string): string[] {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    return entry.isDirectory() ? filesBelow(child) : [child];
  });
}

test("Compass cloud pack follows the v1 manifest and file contract", () => {
  const value = manifest();
  const expectedSkills = [
    "agentic-pm",
    "autonomy-policy",
    "compass-workflow",
    "experiment-workflow",
    "integration-routing",
    "investment-gate",
    "loop-workflow",
    "orchestrator-decisions",
    "pm-coach",
    "pm-signal-synthesis",
    "qa-report-workflow",
    "roadmap-workflow",
    "status-report-workflow",
  ];
  assert.equal(value.schemaVersion, 1);
  assert.equal(value.id, "agentic-pm-compass");
  assert.match(value.version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
  assert.ok(value.sdkCompatibility.length > 0);
  assert.deepEqual(value.requiredHostCapabilities, ["compass.product_state"]);
  assert.ok(value.skills.length > 0 && value.skills.length <= 20);
  assert.deepEqual(value.skills.map((skill) => skill.id).sort(), expectedSkills);
  assert.equal(new Set(value.skills.map((skill) => skill.id)).size, expectedSkills.length);
  assert.ok(value.skills.every((skill) => skill.enabledByDefault === true));

  const declared = new Set([manifestPath]);
  for (const skill of value.skills) {
    assert.match(skill.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(skill.path, `skills/${skill.id}/SKILL.md`);
    declared.add(join(packRoot, skill.path));
    const contents = readFileSync(join(packRoot, skill.path), "utf8");
    assert.match(contents, new RegExp(`^---[\\s\\S]*?\\nname:\\s*${skill.id}\\s*(?:\\n|$)`, "m"));
  }

  assert.deepEqual(filesBelow(packRoot).sort(), [...declared].sort());
  assert.ok(filesBelow(packRoot).reduce((total, path) => total + statSync(path).size, 0) <= 1024 * 1024);
  for (const path of filesBelow(packRoot)) assert.ok(statSync(path).size <= 256 * 1024, path);
});

test("autonomy policy and aligned skills enforce reversibility and irreversible human-first gates", () => {
  const autonomy = readFileSync(join(packRoot, "skills/autonomy-policy/SKILL.md"), "utf8");
  assert.match(autonomy, /Use the host-injected active workspace and only host-provided Compass MCP tools\./);
  assert.match(autonomy, /act, then report/i);
  assert.match(autonomy, /destroying or archiving/i);
  assert.match(autonomy, /reaching outside the team/i);
  assert.match(autonomy, /merging or shipping to production/i);
  assert.match(autonomy, /spending money or committing human time/i);
  assert.match(autonomy, /request_decision/);
  assert.match(autonomy, /threads_post_decision/);
  assert.match(autonomy, /What changed/);
  assert.match(autonomy, /What was inferred/);

  const orchestrator = readFileSync(join(packRoot, "skills/orchestrator-decisions/SKILL.md"), "utf8");
  assert.match(orchestrator, /autonomous/i);
  assert.match(orchestrator, /user-not-present/i);
  assert.match(orchestrator, /reversibility/i);
  assert.match(orchestrator, /request_decision/);
  assert.match(orchestrator, /threads_post_decision/);
  assert.match(orchestrator, /DECISION_RECORDED/);
  assert.match(orchestrator, /close_decision_no_action/);

  const experiment = readFileSync(join(packRoot, "skills/experiment-workflow/SKILL.md"), "utf8");
  assert.match(experiment, /autonomy-policy/);
  assert.match(experiment, /reversible Test results proceed directly/i);
  assert.match(experiment, /human-first gate before irreversible/i);
  assert.doesNotMatch(experiment, /separate explicit user request to (?:persist|log|conclude)/i);

  const loop = readFileSync(join(packRoot, "skills/loop-workflow/SKILL.md"), "utf8");
  assert.match(loop, /health check.*read-only/i);
  assert.match(loop, /autonomy-policy/);
  assert.match(loop, /reversible Loop edits/i);
  assert.match(loop, /human-first gate before irreversible.*archiving or deleting/i);
  assert.doesNotMatch(loop, /explicit user request before (?:archiving|changing).*status/i);

  for (const skill of [
    "agentic-pm",
    "compass-workflow",
    "investment-gate",
    "pm-coach",
    "pm-signal-synthesis",
    "roadmap-workflow",
  ]) {
    const contents = readFileSync(join(packRoot, `skills/${skill}/SKILL.md`), "utf8");
    assert.match(contents, /irreversible/i, skill);
    assert.match(contents, /inferred assumptions/i, skill);
  }
});

test("cloud skills rely only on host-owned Compass context and tools", () => {
  const contents = manifest().skills
    .map((skill) => readFileSync(join(packRoot, skill.path), "utf8"))
    .join("\n");

  for (const forbidden of [
    /pm-config\.md/i,
    /\bcurl\b/i,
    /\bBash\b/i,
    /API[_ ]?key/i,
    /environment variable/i,
    /spawn.*agent/i,
    /sub-?agent/i,
    /Obsidian/i,
    /\bJira\b/i,
    /\bVercel\b/i,
    /https?:\/\//i,
    /write (?:a |the )?(?:file|Markdown)/i,
  ]) {
    assert.doesNotMatch(contents, forbidden);
  }

  assert.match(contents, /host-injected active workspace/i);
  assert.match(contents, /host-provided Compass MCP tools/i);
});

test("status reporting is read-only and archives only in conversation history", () => {
  const contents = readFileSync(join(packRoot, "skills/status-report-workflow/SKILL.md"), "utf8");
  assert.match(contents, /read-only/i);
  assert.match(contents, /assistant response/i);
  assert.match(contents, /conversation history/i);
  assert.match(contents, /only archive/i);
  assert.match(contents, /DATA UNAVAILABLE/);
});

test("QA report workflow saves a linked QA_REPORT Doc with private screenshots", () => {
  const contents = readFileSync(join(packRoot, "skills/qa-report-workflow/SKILL.md"), "utf8");
  assert.match(contents, /QA_REPORT/);
  assert.match(contents, /link_task/);
  assert.match(contents, /prepare_doc_image_upload/);
  assert.match(contents, /NOT VERIFIED/);
  assert.match(contents, /read the saved Doc/i);
  assert.match(contents, /screenshot publication incomplete/);
  assert.match(contents, /sole persistence layer/i);
});

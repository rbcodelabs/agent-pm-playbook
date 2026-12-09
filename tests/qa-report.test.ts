import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const skill = readFileSync("skills/qa-report/SKILL.md", "utf8");

test("qa-report routes through reporting_archive and delivery capabilities", () => {
  assert.match(skill, /integration-routing/);
  assert.match(skill, /`reporting_archive`/);
  assert.match(skill, /`delivery`/);
});

test("qa-report requires observed output, a NOT VERIFIED list and marked PR block", () => {
  assert.match(skill, /NOT VERIFIED/);
  assert.match(skill, /observed/i);
  assert.match(skill, /<!-- qa-report:start -->/);
  assert.match(skill, /<!-- qa-report:end -->/);
  assert.match(skill, /screenshot publication incomplete/);
});

test("qa-report declares provider adapters and forbids silent fallback", () => {
  for (const heading of ["### Compass Docs", "### Obsidian or Markdown", "### JPD"]) {
    assert.ok(skill.includes(heading), heading);
  }
  assert.match(skill, /No silent fallback/);
  assert.match(skill, /actual error text/);
});

test("qa-report does not hard-code a single provider or private context", () => {
  const before = skill.split("## 3. Provider adapters")[0];
  assert.doesNotMatch(before, /Compass|Obsidian|Jira|JPD/);
  assert.doesNotMatch(skill, /\/(?:Users|home)\/|pm-config\.md|workspace ID/i);
});

test("verify-done and the QA agent point to qa-report", () => {
  assert.match(readFileSync("skills/verify-done/SKILL.md", "utf8"), /`qa-report`/);
  assert.match(readFileSync("agents/qa.md", "utf8"), /`qa-report`/);
});

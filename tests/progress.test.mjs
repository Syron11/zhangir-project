import test from "node:test";
import assert from "node:assert/strict";
import {
  emptyModule,
  emptyProgress,
  parseProgress,
  readyToComplete,
} from "../src/progress.ts";
import { modules, sources } from "../src/content.ts";
test("the course includes six expanded modules, 36 varied activities and sourced adaptations", () => {
  assert.equal(modules.length, 6);
  assert.equal(modules.flatMap((m) => m.activities).length, 36);
  assert.ok(
    new Set(modules.flatMap((m) => m.activities.map((a) => a.kind))).size >= 10,
  );
  for (const m of modules) {
    for (const key of [
      "objectives",
      "input",
      "decode",
      "comparison",
      "activities",
      "quiz",
      "teacher",
      "refs",
    ])
      assert.ok(m[key].length >= 1, `${m.id}: ${key}`);
    assert.equal(m.activities.length, 6);
    assert.ok(m.situations.length >= 6);
    assert.ok(m.resourceGuides.length >= 4);
    for (const g of m.resourceGuides)
      assert.ok(sources.some((s) => s.id === g.sourceId));
    for (const section of ["input", "decode", "comparison"])
      for (const block of m[section]) assert.ok(block.examples.length >= 2);
    for (const task of m.activities.slice(3))
      assert.ok(task.roles.length >= 2 && task.steps.length >= 3);
    assert.equal(m.quiz.length, 3);
    assert.ok(m.quote.split(/\s+/).length <= 25, `${m.id}: copyright limit`);
    assert.ok(sources.some((s) => s.id === m.sourceId));
    for (const id of m.refs) assert.ok(sources.some((s) => s.id === id));
    const reading = m.activities[0];
    assert.ok(reading.pre && reading.while && reading.post);
    assert.ok(
      m.adapted &&
        m.adaptation &&
        m.preserved &&
        m.significant &&
        m.assessmentSample,
    );
    for (const q of m.quiz)
      assert.ok(q.answer >= 0 && q.answer < q.options.length && q.explanation);
  }
});
test("progress round-trips all writing, quiz choices and teacher preference", () => {
  const p = emptyProgress();
  p.teacher = true;
  p.modules["2"] = {
    answers: {
      "activity-0": "A source-based interpretation.",
      reflection: "My interpretation changed.",
    },
    quiz: { 0: 0, 1: 1, 2: 2 },
    complete: false,
  };
  assert.deepEqual(parseProgress(JSON.stringify(p)), p);
});
test("malformed data is rejected without silently accepting a wrong schema", () => {
  assert.throws(() => parseProgress("{bad"));
  assert.throws(() => parseProgress('{"version":2,"modules":{}}'));
  assert.deepEqual(parseProgress(null), emptyProgress());
});
test("invalid module ids and malformed fields are filtered", () => {
  const parsed = parseProgress(
    JSON.stringify({
      version: 1,
      modules: {
        99: { complete: true },
        1: {
          answers: { good: "Saved", bad: 5 },
          quiz: { 0: 4, 1: 1 },
          complete: "yes",
        },
      },
      teacher: 1,
    }),
  );
  assert.deepEqual(parsed, {
    version: 1,
    teacher: false,
    modules: {
      1: { answers: { good: "Saved" }, quiz: { 1: 1 }, complete: false },
    },
  });
});
test("completion requires all writing and all correct objective responses", () => {
  const p = emptyModule();
  const key = [1, 2, 0];
  assert.equal(readyToComplete(p, key), false);
  for (const k of [
    "activity-0",
    "activity-1",
    "activity-2",
    "assessment",
    "reflection",
  ])
    p.answers[k] = "A considered written response with evidence.";
  p.quiz = { 0: 1, 1: 2, 2: 1 };
  assert.equal(readyToComplete(p, key), false);
  p.quiz["2"] = 0;
  assert.equal(readyToComplete(p, key), true);
  p.answers.reflection = "  ";
  assert.equal(readyToComplete(p, key), false);
});

test("expanded completion preserves old writing but requires all six tasks", () => {
  const p = emptyModule();
  for (const key of [
    "activity-0",
    "activity-1",
    "activity-2",
    "assessment",
    "reflection",
  ])
    p.answers[key] = "A thoughtful existing response with contextual evidence.";
  p.quiz = { 0: 1, 1: 2, 2: 0 };
  p.complete = true;
  assert.equal(readyToComplete(p, [1, 2, 0], 6), false);
  assert.ok(p.answers["activity-0"].includes("existing"));
  for (let i = 3; i < 6; i++)
    p.answers[`activity-${i}`] =
      "A new practical exchange and its contextual justification.";
  assert.equal(readyToComplete(p, [1, 2, 0], 6), true);
  p.answers["activity-5"] = "";
  assert.equal(readyToComplete(p, [1, 2, 0], 6), false);
});

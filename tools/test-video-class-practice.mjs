import test from "node:test";
import assert from "node:assert/strict";
import { startRound } from "../video-class-practice.mjs";

const fixture = n => Array.from({ length: n }, (_, i) => ({ answer: i % 4 }));
const respond = (round, correct) => {
  const { current, order } = round.state;
  assert.deepEqual([...order].sort(), [0, 1, 2, 3]);
  const result = round.answer((current.question.answer + (correct ? 0 : 1)) % 4);
  assert.equal(result.correct, correct);
  round.advance();
  return result;
};

test("consecutive misses return after three intervening presentations, including reviews", () => {
  const round = startRound(fixture(10));
  const path = [];
  for (let i = 0; i < 9; i++) {
    path.push(round.state.current.index);
    respond(round, ![0, 1, 4].includes(i));
  }
  assert.deepEqual(path, [0, 1, 2, 3, 0, 1, 4, 5, 0]);
  assert.equal(round.state.completed, 6);
  assert.deepEqual([...round.state.missed], [[0, true], [1, true]]);
});

test("the last three original questions do not extend a round", () => {
  const round = startRound(fixture(4));
  assert.equal(respond(round, false).retry, true);
  for (let i = 1; i < 4; i++) assert.equal(respond(round, false).retry, false);
  assert.equal(round.state.current.index, 0);
  assert.equal(round.state.last, true);
  assert.equal(respond(round, false).retry, false);
  assert.equal(round.state.current, undefined);
  assert.equal(round.state.missed.size, 4);
});

test("reviews can be deferred, but first answers cannot be skipped or marked twice", () => {
  const round = startRound(fixture(9));
  round.advance();
  assert.equal(round.state.current.index, 0);
  assert.equal(round.answer(-1), null);
  round.answer(1);
  assert.equal(round.answer(0), null);
  round.advance();
  for (let i = 0; i < 3; i++) respond(round, false);
  for (let i = 0; i < 4; i++) {
    assert.equal(round.state.current.review, true);
    round.advance();
  }
  assert.equal(round.state.current.index, 4);
  assert.equal(round.state.completed, 4);
  assert.equal(round.state.missed.get(0), false);
});

test("restarts are independent, with exactly one first try per question", () => {
  const data = fixture(66);
  for (let run = 0; run < 10; run++) {
    const round = startRound(data);
    assert.equal(round.state.missed.size, 0);
    for (let i = 0; i < data.length; i++) respond(round, i < 65 || run % 2 === 0);
    assert.equal(round.state.completed, 66);
    assert.equal(round.state.current, undefined);
    assert.equal(round.state.missed.size, run % 2);
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import { createVisibilityPlayback } from "../src/components/intro-video/visibilityPlayback.mjs";

function setup() {
  const blocked = [];
  const video = {
    muted: false,
    currentTime: 0,
    paused: true,
    playCalls: 0,
    play() {
      this.playCalls += 1;
      this.paused = false;
      return Promise.resolve();
    },
    pause() { this.paused = true; },
  };
  const playback = createVisibilityPlayback(video, (value) => blocked.push(value));
  return { video, playback, blocked };
}

test("starts at 40%, continues through the middle range, pauses at 5%", () => {
  const { video, playback } = setup();
  playback.updateVisibility(0.399);
  assert.equal(video.playCalls, 0);
  playback.updateVisibility(0.4);
  assert.equal(video.paused, false);
  playback.updateVisibility(0.2);
  playback.updateVisibility(0.051);
  assert.equal(video.paused, false);
  playback.updateVisibility(0.05);
  assert.equal(video.paused, true);
});

test("waits for 40% on re-entry and preserves position and the user's mute choice", () => {
  const { video, playback } = setup();
  playback.updateVisibility(0.8);
  video.currentTime = 24;
  video.muted = true;
  playback.updateVisibility(0);
  playback.updateVisibility(0.2);
  assert.equal(video.paused, true);
  playback.updateVisibility(0.4);
  assert.equal(video.paused, false);
  assert.equal(video.playCalls, 2);
  assert.equal(video.currentTime, 24);
  assert.equal(video.muted, true);
});

test("keeps a manual pause until the section leaves and re-enters", () => {
  const { video, playback } = setup();
  playback.updateVisibility(0.4);
  playback.pause();
  playback.updateVisibility(1);
  playback.updateVisibility(0.7);
  assert.equal(video.paused, true);
  assert.equal(video.playCalls, 1);
  playback.updateVisibility(0.05);
  playback.updateVisibility(0.5);
  assert.equal(video.playCalls, 2);
});

test("reports blocked audible autoplay without silently muting; manual retry succeeds", async () => {
  const { video, playback, blocked } = setup();
  video.play = () => Promise.reject(Object.assign(new Error("Blocked"), { name: "NotAllowedError" }));
  playback.updateVisibility(0.4);
  await Promise.resolve();
  assert.equal(blocked.at(-1), true);
  assert.equal(video.muted, false);
  video.play = () => { video.paused = false; return Promise.resolve(); };
  await playback.play();
  assert.equal(video.paused, false);
  assert.equal(blocked.at(-1), false);
});

test("a delayed play completion cannot restart the video after leaving", async () => {
  const { video, playback } = setup();
  let resolvePlay;
  video.play = () => new Promise((resolve) => { resolvePlay = resolve; });
  playback.updateVisibility(0.4);
  playback.updateVisibility(0.01);
  video.paused = false;
  resolvePlay();
  await Promise.resolve();
  assert.equal(video.paused, true);
});

test("a late autoplay rejection is ignored after leaving", async () => {
  const { video, playback, blocked } = setup();
  let rejectPlay;
  video.play = () => new Promise((_, reject) => { rejectPlay = reject; });
  playback.updateVisibility(0.4);
  playback.updateVisibility(0);
  rejectPlay(Object.assign(new Error("Blocked"), { name: "NotAllowedError" }));
  await Promise.resolve();
  assert.equal(blocked.at(-1), false);
});

test("unmount stops playback and ignores further visibility updates", () => {
  const { video, playback } = setup();
  playback.updateVisibility(0.4);
  playback.dispose();
  playback.updateVisibility(0);
  playback.updateVisibility(1);
  assert.equal(video.paused, true);
  assert.equal(video.playCalls, 1);
});

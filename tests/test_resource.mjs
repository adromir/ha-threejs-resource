import assert from "node:assert/strict";
import test from "node:test";

import { loadThreeJS } from "../threejs-resource.js";

test("loadThreeJS loads pinned Three.js, OrbitControls, and GLTFLoader", async () => {
  const THREE = await loadThreeJS();
  assert.equal(typeof THREE.Scene, "function");
  assert.equal(typeof THREE.PerspectiveCamera, "function");
  assert.equal(typeof THREE.WebGLRenderer, "function");
  assert.equal(typeof THREE.OrbitControls, "function");
  assert.equal(typeof THREE.GLTFLoader, "function");

  const second = await loadThreeJS();
  assert.strictEqual(second, THREE);
});

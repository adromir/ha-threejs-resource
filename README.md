# Home Assistant: Shared Three.js Resource

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170.0-black.svg)](https://threejs.org/)

A shared, pinned **Three.js (`0.170.0`)** Lovelace runtime resource for Home Assistant (`window.THREE`, `window.loadThreeJS()`), bundling `three.module.min.js`, `OrbitControls`, and `GLTFLoader` locally so 3D cards do not need to duplicate 800 KB+ bundles or rely on external CDNs.

![Shared Three.js Resource Preview](assets/preview.png)

## Why Use This Resource?

- **Single Shared Bundle**: Prevents multiple 3D cards (3D Floorplan, 3D Astronomy) from loading duplicate copies of Three.js.
- **100% Local & Offline-Ready**: Serves pinned Three.js `0.170.0` modules directly from Home Assistant without external CDN calls.
- **Idempotent Loader**: Exposes `window.THREE` and `await window.loadThreeJS()` plus the `threejs-resource-ready` window event.

## Installation (HACS)

1. Open **HACS → Frontend → ⋮ → Custom repositories**.
2. Add `https://github.com/adromir/ha-threejs-resource` with category **Dashboard / Lovelace**.
3. Install **Shared Three.js Resource** and ensure `/hacsfiles/ha-threejs-resource/threejs-resource.js` is registered under **Settings → Dashboards → Resources** (as **JavaScript Module**).

## Usage in Custom 3D Cards

```javascript
const THREE = await window.loadThreeJS();
const scene = new THREE.Scene();
const controls = new THREE.OrbitControls(camera, renderer.domElement);
const loader = new THREE.GLTFLoader();
```

## Disclaimer

This resource is intended as a shared dependency for Home Assistant 3D Lovelace cards. Pinning ensures predictable WebGL behavior across updates.

## License

MIT License — Author: **Adromir** (<https://github.com/adromir>)

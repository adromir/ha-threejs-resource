const THREE_VERSION = "0.170.0";
const RESOURCE_VERSION = "1.0.0";

let loadPromise = null;

/**
 * Load the pinned Three.js runtime and standard addons (OrbitControls, GLTFLoader)
 * once and expose them on window.THREE.
 */
export async function loadThreeJS(baseUrl = import.meta.url) {
  if (typeof window !== "undefined" && window.THREE?.WebGLRenderer) {
    return window.THREE;
  }
  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = (async () => {
    const coreUrl = new URL("./vendor/three.module.min.js", baseUrl).href;
    const orbitUrl = new URL("./vendor/OrbitControls.js", baseUrl).href;
    const gltfUrl = new URL("./vendor/GLTFLoader.js", baseUrl).href;

    let coreMod;
    let orbitMod;
    let gltfMod;
    try {
      [coreMod, orbitMod, gltfMod] = await Promise.all([
        import(coreUrl),
        import(orbitUrl),
        import(gltfUrl),
      ]);
    } catch {
      [coreMod, orbitMod, gltfMod] = await Promise.all([
        import(`https://esm.sh/three@${THREE_VERSION}`),
        import(`https://esm.sh/three@${THREE_VERSION}/examples/jsm/controls/OrbitControls.js`),
        import(`https://esm.sh/three@${THREE_VERSION}/examples/jsm/loaders/GLTFLoader.js`),
      ]);
    }

    const threeNamespace = {
      ...coreMod,
      OrbitControls: orbitMod.OrbitControls,
      GLTFLoader: gltfMod.GLTFLoader,
    };

    if (typeof window !== "undefined") {
      window.THREE = threeNamespace;
      window.THREE_RESOURCE_VERSION = THREE_VERSION;
      window.dispatchEvent(
        new CustomEvent("threejs-resource-ready", { detail: threeNamespace })
      );
    }
    return threeNamespace;
  })();

  return loadPromise;
}

if (typeof window !== "undefined") {
  window.THREE_RESOURCE_VERSION = THREE_VERSION;
  window.loadThreeJS = loadThreeJS;
  loadThreeJS().catch((err) => {
    console.error("Failed to preload Three.js resource:", err);
  });
  console.info(
    `%c THREEJS-RESOURCE %c v${RESOURCE_VERSION} (three@${THREE_VERSION}) `,
    "background:#049ef4;color:#fff;font-weight:700",
    "background:#1a222d;color:#fff"
  );
}

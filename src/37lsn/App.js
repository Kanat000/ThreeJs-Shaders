import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import halftoneVertexShader from "./shaders/halftone/vertex.glsl";
import halftoneFragmentShader from "./shaders/halftone/fragment.glsl";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas");

// Scene
const scene = new THREE.Scene();

// Loaders
const gltfLoader = new GLTFLoader();

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
  pixelRatio: Math.min(window.devicePixelRatio, 2),
  resolution: new THREE.Vector2(),
};
sizes.resolution = new THREE.Vector3(
  sizes.width * sizes.pixelRatio,
  sizes.height * sizes.pixelRatio
);

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  sizes.pixelRatio = Math.min(window.devicePixelRatio, 2);
  sizes.resolution.set(
    sizes.width * sizes.pixelRatio,
    sizes.height * sizes.pixelRatio
  );

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(sizes.pixelRatio);
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  25,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 7;
camera.position.y = 7;
camera.position.z = 7;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const rendererParameters = {};
rendererParameters.clearColor = "#26132f";

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
});
renderer.setClearColor(rendererParameters.clearColor);
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(sizes.pixelRatio);

gui.addColor(rendererParameters, "clearColor").onChange(() => {
  renderer.setClearColor(rendererParameters.clearColor);
});

/**
 * Material
 */
const materialParameters = {};
materialParameters.color = "#ff794d";
materialParameters.halftone = {
  lightGrids: 100,
  shadowGrids: 90,

  shadowRange: new THREE.Vector2(-1.8, 1.5),
  lightRange: new THREE.Vector2(0.3, 2.0),

  lightPower: 0.5,
  shadowPower: 0.5,
};
materialParameters.halftone.lightColor = "#fffcad";
materialParameters.halftone.shadowColor = "#ce4040";

const material = new THREE.ShaderMaterial({
  vertexShader: halftoneVertexShader,
  fragmentShader: halftoneFragmentShader,
  uniforms: {
    uColor: new THREE.Uniform(new THREE.Color(materialParameters.color)),
    uShadeColor: new THREE.Uniform(
      new THREE.Color(materialParameters.shadeColor)
    ),
    uResolution: new THREE.Uniform(sizes.resolution),
    uHalftoneLightColor: new THREE.Uniform(
      new THREE.Color(materialParameters.halftone.lightColor)
    ),
    uHalftoneShadowColor: new THREE.Uniform(
      new THREE.Color(materialParameters.halftone.shadowColor)
    ),
    uHalftoneLightGrid: new THREE.Uniform(
      materialParameters.halftone.lightGrids
    ),
    uHalftoneShadowGrid: new THREE.Uniform(
      materialParameters.halftone.shadowGrids
    ),

    uHalftoneLightRange: new THREE.Uniform(
      materialParameters.halftone.lightRange
    ),
    uHalftoneShadowRange: new THREE.Uniform(
      materialParameters.halftone.shadowRange
    ),

    uHalftoneLightPower: new THREE.Uniform(
      materialParameters.halftone.lightPower
    ),
    uHalftoneShadowPower: new THREE.Uniform(
      materialParameters.halftone.shadowPower
    ),
  },
});

gui.addColor(materialParameters, "color").onChange(() => {
  material.uniforms.uColor.value.set(materialParameters.color);
});

gui.addColor(materialParameters.halftone, "lightColor").onChange(() => {
  material.uniforms.uHalftoneLightColor.value.set(
    materialParameters.halftone.lightColor
  );
});

gui.addColor(materialParameters.halftone, "shadowColor").onChange(() => {
  material.uniforms.uHalftoneShadowColor.value.set(
    materialParameters.halftone.shadowColor
  );
});

gui
  .add(materialParameters.halftone, "lightGrids")
  .min(0)
  .max(200)
  .step(10)
  .onChange((val) => (material.uniforms.uHalftoneLightGrid.value = val));
gui
  .add(materialParameters.halftone, "shadowGrids")
  .min(0)
  .max(200)
  .step(10)
  .onChange((val) => (material.uniforms.uHalftoneShadowGrid.value = val));

gui
  .add(materialParameters.halftone.lightRange, "x")
  .name("light range min")
  .min(-5.0)
  .max(1.0)
  .step(0.01)
  .onChange(
    (val) =>
      (material.uniforms.uHalftoneLightRange.value = new THREE.Vector2(
        val,
        materialParameters.halftone.lightRange.y
      ))
  );

gui
  .add(materialParameters.halftone.lightRange, "y")
  .name("light range max")
  .min(-1.0)
  .max(5.0)
  .step(0.01)
  .onChange(
    (val) =>
      (material.uniforms.uHalftoneLightRange.value = new THREE.Vector2(
        materialParameters.halftone.lightRange.x,
        val
      ))
  );

gui
  .add(materialParameters.halftone.shadowRange, "x")
  .name("shadow range min")
  .min(-5.0)
  .max(1.0)
  .step(0.01)
  .onChange(
    (val) =>
      (material.uniforms.uHalftoneShadowRange.value = new THREE.Vector2(
        val,
        materialParameters.halftone.shadowRange.y
      ))
  );
gui
  .add(materialParameters.halftone.shadowRange, "y")
  .name("shadow range max")
  .min(-1.0)
  .max(5.0)
  .step(0.01)
  .onChange(
    (val) =>
      (material.uniforms.uHalftoneShadowRange.value = new THREE.Vector2(
        materialParameters.halftone.shadowRange.x,
        val
      ))
  );

gui
  .add(materialParameters.halftone, "lightPower")
  .min(0.0)
  .max(2.0)
  .step(0.01)
  .onChange((val) => (material.uniforms.uHalftoneLightPower.value = val));

gui
  .add(materialParameters.halftone, "shadowPower")
  .min(0.0)
  .max(2.0)
  .step(0.01)
  .onChange((val) => (material.uniforms.uHalftoneShadowPower.value = val));

/**
 * Objects
 */
// Torus knot
const torusKnot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(0.6, 0.25, 128, 32),
  material
);
torusKnot.position.x = 3;
scene.add(torusKnot);

// Sphere
const sphere = new THREE.Mesh(new THREE.SphereGeometry(), material);
sphere.position.x = -3;
scene.add(sphere);

// Suzanne
let suzanne = null;
gltfLoader.load("./src/37lsn/static/suzanne.glb", (gltf) => {
  suzanne = gltf.scene;
  suzanne.traverse((child) => {
    if (child.isMesh) child.material = material;
  });
  scene.add(suzanne);
});

/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // Rotate objects
  if (suzanne) {
    suzanne.rotation.x = -elapsedTime * 0.1;
    suzanne.rotation.y = elapsedTime * 0.2;
  }

  sphere.rotation.x = -elapsedTime * 0.1;
  sphere.rotation.y = elapsedTime * 0.2;

  torusKnot.rotation.x = -elapsedTime * 0.1;
  torusKnot.rotation.y = elapsedTime * 0.2;

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

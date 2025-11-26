import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import GUI from "lil-gui";
import particlesVertexShader from "./shaders/particles/vertex.glsl";
import particlesFragmentShader from "./shaders/particles/fragment.glsl";
import { GPUComputationRenderer } from "three/addons/misc/GPUComputationRenderer.js";
import gpgpuParticlesShader from "./shaders/gpgpu/particles.glsl";

/**
 * Base
 */
// Debug
const gui = new GUI({ width: 340 });
const debugObject = {};

// Canvas
const canvas = document.querySelector("canvas");

// Scene
const scene = new THREE.Scene();

// Loaders
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("./src/41lsn-by-ai/static/draco/");

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const gltf = await gltfLoader.loadAsync("./src/41lsn-by-ai/static/model.glb");
console.log(gltf);

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
  pixelRatio: Math.min(window.devicePixelRatio, 2),
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  sizes.pixelRatio = Math.min(window.devicePixelRatio, 2);

  // Materials
  particles.material.uniforms.uResolution.value.set(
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
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(4.5, 4, 11);
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(sizes.pixelRatio);

debugObject.clearColor = "#29191f";
renderer.setClearColor(debugObject.clearColor);

/**Playground */
const playground = {};
playground.animationType = "auto";
/**
 * Raycaster
 */
const raycaster = new THREE.Raycaster();
const raycasterParams = {};
raycasterParams.cursor = new THREE.Vector2(9999, 9999);
raycasterParams.cursorPrev = new THREE.Vector2(9999, 9999);

window.addEventListener("mousemove", (event) => {
  const mouse = {};
  mouse.x = (event.clientX / sizes.width) * 2 - 1;
  mouse.y = -(event.clientY / sizes.height) * 2 + 1;

  raycasterParams.cursorPrev = raycasterParams.cursor;
  raycasterParams.cursor = mouse;
});

/**
 * Particles
 */

const gpgpu = {};

const particles = {};

const baseGeometry = {};

baseGeometry.instance = gltf.scene.children[0].geometry;

// Proxy Mesh for Raycaster
const proxyMaterial = new THREE.MeshBasicMaterial({ visible: false });
const proxyMesh = new THREE.Mesh(baseGeometry.instance, proxyMaterial);
scene.add(proxyMesh);

baseGeometry.count = baseGeometry.instance.attributes.position.count;
gpgpu.size = Math.ceil(Math.sqrt(baseGeometry.count));

const particlesUvArray = new Float32Array(baseGeometry.count * 2);
for (let y = 0; y < gpgpu.size; y++) {
  for (let x = 0; x < gpgpu.size; x++) {
    const i = y * gpgpu.size + x;
    const i2 = i * 2;

    const uvX = (x + 0.5) / gpgpu.size;
    const uvY = (y + 0.5) / gpgpu.size;
    particlesUvArray[i2] = uvX;
    particlesUvArray[i2 + 1] = uvY;
  }
}
particles.geometry = new THREE.BufferGeometry();
particles.geometry.setDrawRange(0, baseGeometry.count);
particles.geometry.setAttribute(
  "aParticleUV",
  new THREE.BufferAttribute(particlesUvArray, 2)
);
particles.geometry.setAttribute(
  "aColor",
  baseGeometry.instance.attributes.color
);
// Material
particles.material = new THREE.ShaderMaterial({
  vertexShader: particlesVertexShader,
  fragmentShader: particlesFragmentShader,
  uniforms: {
    uSize: new THREE.Uniform(0.07),
    uResolution: new THREE.Uniform(
      new THREE.Vector2(
        sizes.width * sizes.pixelRatio,
        sizes.height * sizes.pixelRatio
      )
    ),
    uParticlesTexture: new THREE.Uniform(),
  },
});

// Points
particles.points = new THREE.Points(particles.geometry, particles.material);
scene.add(particles.points);

/**
 * GPU Compute
 */

gpgpu.computation = new GPUComputationRenderer(
  gpgpu.size,
  gpgpu.size,
  renderer
);

const baseParticlesTexture = gpgpu.computation.createTexture();

for (let i = 0; i < baseGeometry.count; i++) {
  const i3 = i * 3;
  const i4 = i * 4;

  baseParticlesTexture.image.data[i4] =
    baseGeometry.instance.attributes.position.array[i3];
  baseParticlesTexture.image.data[i4 + 1] =
    baseGeometry.instance.attributes.position.array[i3 + 1];
  baseParticlesTexture.image.data[i4 + 2] =
    baseGeometry.instance.attributes.position.array[i3 + 2];
  baseParticlesTexture.image.data[i4 + 3] = Math.random();
}

gpgpu.particleVariable = gpgpu.computation.addVariable(
  "uParticles",
  gpgpuParticlesShader,
  baseParticlesTexture
);

gpgpu.particleVariable.material.uniforms.uTime = new THREE.Uniform(0);
gpgpu.particleVariable.material.uniforms.uDeltaTime = new THREE.Uniform(0);
gpgpu.particleVariable.material.uniforms.uBaseParticle = new THREE.Uniform(
  baseParticlesTexture
);
gpgpu.particleVariable.material.uniforms.uFlowFieldInfluence =
  new THREE.Uniform(0.5);
gpgpu.particleVariable.material.uniforms.uFlowFieldStrength = new THREE.Uniform(
  2
);
gpgpu.particleVariable.material.uniforms.uFlowFieldFrequency =
  new THREE.Uniform(0.5);
gpgpu.particleVariable.material.uniforms.uMouse = new THREE.Uniform(new THREE.Vector3(9999, 9999, 9999));
gpgpu.particleVariable.material.uniforms.uMouseVelocity = new THREE.Uniform(new THREE.Vector3(0, 0, 0));
gpgpu.particleVariable.material.uniforms.uMouseState = new THREE.Uniform(0); // 0: inactive, 1: active
gpgpu.particleVariable.material.uniforms.uHoverRadius = new THREE.Uniform(2.0); // Default radius
gpgpu.computation.setVariableDependencies(gpgpu.particleVariable, [
  gpgpu.particleVariable,
]);

gpgpu.computation.init();

/**
 * Debug
 */

gpgpu.debug = new THREE.Mesh(
  new THREE.PlaneGeometry(3, 3),
  new THREE.MeshBasicMaterial({
    map: gpgpu.computation.getCurrentRenderTarget(gpgpu.particleVariable)
      .texture,
  })
);
gpgpu.debug.position.x = 3;
gpgpu.debug.visible = false;
scene.add(gpgpu.debug);

/**
 * Tweaks
 */
gui
  .add(playground, "animationType", ["auto", "onHover"])
  .name("Animation type");
gui
  .add(gpgpu.particleVariable.material.uniforms.uFlowFieldStrength, "value")
  .min(0)
  .max(10)
  .step(0.001)
  .name("uFlowfieldStrength");
gui
  .add(gpgpu.particleVariable.material.uniforms.uFlowFieldFrequency, "value")
  .min(0)
  .max(1)
  .step(0.001)
  .name("uFlowfieldFrequency");
gui
  .add(gpgpu.particleVariable.material.uniforms.uFlowFieldInfluence, "value")
  .min(0)
  .max(1)
  .step(0.001)
  .name("uFlowfieldInfluence");
gui.addColor(debugObject, "clearColor").onChange(() => {
  renderer.setClearColor(debugObject.clearColor);
});
gui
  .add(particles.material.uniforms.uSize, "value")
  .min(0)
  .max(1)
  .step(0.001)
  .step(0.001)
  .name("uSize");
gui
  .add(gpgpu.particleVariable.material.uniforms.uHoverRadius, "value")
  .min(0)
  .max(10)
  .step(0.1)
  .name("uHoverRadius");

/**
 * Animate
 */
const clock = new THREE.Clock();
let previousTime = 0;

const tick = () => {
  const elapsedTime = clock.getElapsedTime();
  const deltaTime = elapsedTime - previousTime;
  previousTime = elapsedTime;

  raycaster.setFromCamera(raycasterParams.cursor, camera);
  const intersects = raycaster.intersectObject(proxyMesh);
  
  if(intersects.length > 0) {
    const intersect = intersects[0];
    const targetMousePosition = intersect.point;
    
    // Smoothly interpolate current mouse position towards target
    const currentMouse = gpgpu.particleVariable.material.uniforms.uMouse.value;
    const lerpFactor = 0.1; // Adjust for more/less smoothing
    
    const previousMouse = currentMouse.clone();
    currentMouse.lerp(targetMousePosition, lerpFactor);
    
    // Calculate velocity based on smoothed position
    const velocity = new THREE.Vector3()
      .copy(currentMouse)
      .sub(previousMouse)
      .divideScalar(deltaTime || 0.016);

    gpgpu.particleVariable.material.uniforms.uMouseVelocity.value.copy(velocity);
    gpgpu.particleVariable.material.uniforms.uMouseState.value = 1;
  } else {
    // Smoothly decay velocity when not interacting
    gpgpu.particleVariable.material.uniforms.uMouseVelocity.value.lerp(new THREE.Vector3(0, 0, 0), 0.05);
    
    // Decay uMouseState
    const currentState = gpgpu.particleVariable.material.uniforms.uMouseState.value;
    const decayRate = 0.5; // Adjust for duration of decay (lower = longer)
    const newState = Math.max(0, currentState - deltaTime * decayRate);
    gpgpu.particleVariable.material.uniforms.uMouseState.value = newState;
  }

  // GPGPU Update
  gpgpu.particleVariable.material.uniforms.uTime.value = elapsedTime;
  gpgpu.particleVariable.material.uniforms.uDeltaTime.value = deltaTime;

  gpgpu.computation.compute();
  particles.material.uniforms.uParticlesTexture.value =
    gpgpu.computation.getCurrentRenderTarget(gpgpu.particleVariable).texture;

  // Update controls
  controls.update();

  // Render normal scene
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

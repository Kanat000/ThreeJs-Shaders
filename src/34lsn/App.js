import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";
import vertexShader from "./shaders/vertex.glsl";
import fragmentShader from "./shaders/fragment.glsl";
import gsap from "gsap";

/**
 * Base
 */
// Debug
const gui = new GUI({ width: 340 });

// Canvas
const canvas = document.querySelector("canvas");

// Scene
const scene = new THREE.Scene();

// Loaders
const textureLoader = new THREE.TextureLoader();

const textures = [
  textureLoader.load("./src/34lsn/static/1.png"),
  textureLoader.load("./src/34lsn/static/2.png"),
  textureLoader.load("./src/34lsn/static/3.png"),
  textureLoader.load("./src/34lsn/static/4.png"),
  textureLoader.load("./src/34lsn/static/5.png"),
  textureLoader.load("./src/34lsn/static/6.png"),
  textureLoader.load("./src/34lsn/static/7.png"),
  textureLoader.load("./src/34lsn/static/8.png"),
];

const colors = [
  "#FF664B",
  "#FF3F3F",
  "#05FF1C",
  "#0078FF",
  "#FFC100",
  "#3E00F9",
  "#E82560",
];

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
  pixelRatio: Math.min(window.devicePixelRatio, 2),
};
sizes.resolution = new THREE.Vector2(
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
camera.position.set(1.5, 0, 6);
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

/**
 * Firework
 */

const createFirework = (options) => {
  const {
    count = 400,
    size = 0.5,
    position = new THREE.Vector3(),
    texture = textures[7],
    color = new THREE.Color("#FF664B"),
    radius = 1,
  } = options;
  const positions = new Float32Array(count * 3);
  const aScale = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const spherical = new THREE.Spherical(
      radius * (0.75 + Math.random() * 0.25),
      Math.random() * Math.PI,
      Math.random() * Math.PI * 2
    );
    const position = new THREE.Vector3();
    position.setFromSpherical(spherical);

    const i3 = i * 3;
    positions[i3] = position.x;
    positions[i3 + 1] = position.y;
    positions[i3 + 2] = position.z;
    aScale[i] = Math.random() * 0.7 + 0.3;
  }

  const fireworkGeometry = new THREE.BufferGeometry();
  fireworkGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  fireworkGeometry.setAttribute(
    "aScale",
    new THREE.Float32BufferAttribute(aScale, 1)
  );

  const progress = new THREE.Uniform(0);
  texture.flipY = false;
  const fireworkMaterial = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uSize: new THREE.Uniform(size),
      uResolution: new THREE.Uniform(sizes.resolution),
      uTexture: new THREE.Uniform(texture),
      uColor: new THREE.Uniform(color),
      uProgress: progress,
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const firework = new THREE.Points(fireworkGeometry, fireworkMaterial);
  firework.position.copy(position);
  scene.add(firework);

  const destroy = () => {
    scene.remove(firework);
    fireworkGeometry.dispose();
    fireworkMaterial.dispose();
  };

  gsap.to(progress, {
    value: 1,
    ease: "linear",
    duration: 3,
    onComplete: destroy,
  });
};

createFirework({
  count: 400,
  size: 0.2,
  position: new THREE.Vector3(),
  texture: textures[7],
  color: new THREE.Color("#d059c5"),
  radius: 0.5,
});

window.addEventListener("click", () => {
  const position = new THREE.Vector3(
    (Math.random() - 0.5) * 2,
    Math.random(),
    (Math.random() - 0.5) * 2
  );
  const count = 200 + Math.random() * 400;
  const size = 0.2 + Math.random() * 0.2;
  const texture = textures[Math.round(Math.random() * (textures.length - 1))];
  const color = colors[Math.round(Math.random() * (colors.length - 1))];
  createFirework({
    count,
    position,
    radius: 0.4 + Math.random() * 0.3,
    size,
    texture,
    color: new THREE.Color(color),
  });
});

/**
 * Animate
 */
const tick = () => {
  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

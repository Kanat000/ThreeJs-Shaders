import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";
import fragmentShader from "./fragment.glsl";
import vertexShader from "./vertex.glsl";

/**
 * Wrapper Element
 */
const canvasElem = document.getElementById("canvas");
const gui = new GUI();
/*
 * Constants
 */
const wrapperSizes = {
  width: canvasElem.clientWidth,
  height: canvasElem.clientHeight,
  ratio: canvasElem.clientWidth / canvasElem.clientHeight,
};
const updateWrapperSizes = (newWidth, newHeight) => {
  wrapperSizes.width = newWidth;
  wrapperSizes.height = newHeight;
  wrapperSizes.ratio = newWidth / newHeight;
};

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvasElem,
});
renderer.setSize(wrapperSizes.width, wrapperSizes.height);
renderer.setPixelRatio(window.devicePixelRatio);

/**
 * Scene
 */
const scene = new THREE.Scene();

/**
 * Mesh
 */
const textureLoader = new THREE.TextureLoader();

const planeGeometry = new THREE.PlaneGeometry(1, 1, 32, 32);

const settings = {
  wave: {
    amplitude: new THREE.Vector2(0.18, 0.42),
    frequency: new THREE.Vector2(10.0, 10.0),
  },
  colors: {
    deep: new THREE.Color("#090986"),
    surface: new THREE.Color("#39a6d5"),
  },
};

const planeMaterial = new THREE.ShaderMaterial({
  vertexShader: vertexShader,
  fragmentShader: fragmentShader,
  uniforms: {
    uWaveAmplitude: { value: settings.wave.amplitude },
    uWaveFrequency: { value: settings.wave.frequency },
    uDepthColor: { value: settings.colors.deep },
    uSurfaceColor: { value: settings.colors.surface },
    uTime: { value: 0 },
  },
});

gui
  .add(settings.wave.amplitude, "x")
  .name("Amplitude X")
  .min(0.0)
  .max(1.0)
  .step(0.01);
gui
  .add(settings.wave.amplitude, "y")
  .name("Amplitude Z")
  .min(0.0)
  .max(1.0)
  .step(0.01);

gui
  .add(settings.wave.frequency, "x")
  .name("Frequency X")
  .min(0.0)
  .max(20.0)
  .step(1);
gui
  .add(settings.wave.frequency, "y")
  .name("Frequency Z")
  .min(0.0)
  .max(20.0)
  .step(1);

gui
  .addColor(settings.colors, "deep")
  .name("Deep color")
  .onChange((val) => {
    // console.log(new THREE.Color(val).getHexString());
    planeMaterial.uniforms.uDepthColor.value = new THREE.Color(val);
  });

gui
  .addColor(settings.colors, "surface")
  .name("Surface color")
  .onChange((val) => {
    // console.log(new THREE.Color(val).getHex());
    planeMaterial.uniforms.uSurfaceColor.value = new THREE.Color(val);
  });

const plane = new THREE.Mesh(planeGeometry, planeMaterial);

plane.rotation.x = -Math.PI / 2;
scene.add(plane);

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight("#86cdff", 0.275);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight("#86cdff", 1);
directionalLight.position.set(20, 15, -15);
scene.add(directionalLight);

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, wrapperSizes.ratio, 0.1, 1000);
camera.position.set(0.2, 0.8, 1);
/**
 * Controls
 */
const control = new OrbitControls(camera, renderer.domElement);
control.enableDamping = true;

/**
 * Adaptivity
 */
window.addEventListener("resize", () => {
  updateWrapperSizes(window.innerWidth, window.innerHeight);
  camera.aspect = wrapperSizes.ratio;
  camera.updateProjectionMatrix();
  renderer.setSize(wrapperSizes.width, wrapperSizes.height);
});

/**
 * Timer
 */
const timer = new THREE.Timer();
const tick = () => {
  control.update();
  timer.update();
  planeMaterial.uniforms.uTime.value = timer.getElapsed();

  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};

tick();

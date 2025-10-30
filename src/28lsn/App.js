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

const planeMaterial = new THREE.ShaderMaterial({
  vertexShader: vertexShader,
  fragmentShader: fragmentShader,
});

const box = new THREE.Mesh(planeGeometry, planeMaterial);

scene.add(box);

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
camera.position.set(0.2, 0.2, 1);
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
const timer = new THREE.Clock();
const tick = () => {
  control.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};

tick();

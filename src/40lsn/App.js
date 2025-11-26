import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import GUI from "lil-gui";
import gsap from "gsap";
import particlesVertexShader from "./shaders/particles/vertex.glsl";
import particlesFragmentShader from "./shaders/particles/fragment.glsl";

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
dracoLoader.setDecoderPath("./src/40lsn/static/draco/");
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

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
camera.position.set(0, 0, 8 * 2);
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

debugObject.clearColor = "#160920";
gui.addColor(debugObject, "clearColor").onChange(() => {
  renderer.setClearColor(debugObject.clearColor);
});
renderer.setClearColor(debugObject.clearColor);

/**
 * Particles
 */
let particles = null;

gltfLoader.load("./src/40lsn/static/models.glb", (gltf) => {
  let models = gltf.scene.children.map((model) => {
    return {
      name: model.name,
      position: model.geometry.attributes.position.array,
    };
  });

  const maxVertexCount = models.reduce(
    (max, model) => Math.max(max, model.position.length),
    0
  );

  models = models.map((model) => {
    let newPosition = new Float32Array(maxVertexCount);
    let sizes = new Float32Array(maxVertexCount);
    let actualLength = model.position.length;

    for (let i = 0; i < maxVertexCount / 3; i++) {
      const i3 = i * 3;
      if (i3 < actualLength) {
        newPosition[i3] = model.position[i3];
        newPosition[i3 + 1] = model.position[i3 + 1];
        newPosition[i3 + 2] = model.position[i3 + 2];
      } else {
        const randomIndex = Math.floor(Math.random() * (actualLength / 3)) * 3;
        newPosition[i3] = model.position[randomIndex];
        newPosition[i3 + 1] = model.position[randomIndex + 1];
        newPosition[i3 + 2] = model.position[randomIndex + 2];
      }

      sizes[i] = Math.random();
    }

    return { ...model, position: newPosition, sizes: sizes };
  });

  particles = {};

  particles.current = 0;
  particles.colorA = "#ff7300";
  particles.colorB = "#0091ff";

  // Geometry
  particles.geometry = new THREE.BufferGeometry();
  particles.geometry.attributes.position = new THREE.BufferAttribute(
    models[particles.current].position,
    3
  );
  particles.geometry.setAttribute(
    "aTargetPosition",
    new THREE.BufferAttribute(models[1].position, 3)
  );

  particles.geometry.setAttribute(
    "aSize",
    new THREE.BufferAttribute(models[particles.current].sizes, 1)
  );

  particles.geometry.setAttribute(
    "aTargetSize",
    new THREE.BufferAttribute(models[1].sizes, 1)
  );

  // Material
  particles.material = new THREE.ShaderMaterial({
    vertexShader: particlesVertexShader,
    fragmentShader: particlesFragmentShader,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      uSize: new THREE.Uniform(0.35),
      uResolution: new THREE.Uniform(
        new THREE.Vector2(
          sizes.width * sizes.pixelRatio,
          sizes.height * sizes.pixelRatio
        )
      ),
      uProgress: new THREE.Uniform(0),
      uColorA: new THREE.Uniform(new THREE.Color(particles.colorA)),
      uColorB: new THREE.Uniform(new THREE.Color(particles.colorB)),
    },
  });

  // Points
  particles.points = new THREE.Points(particles.geometry, particles.material);
  particles.points.frustumCulled = false;

  scene.add(particles.points);

  //Animation
  particles.morph = (index) => {
    particles.geometry.setAttribute(
      "aTargetPosition",
      new THREE.BufferAttribute(models[index].position, 3)
    );

    particles.geometry.setAttribute(
      "aTargetSize",
      new THREE.BufferAttribute(models[index].sizes, 1)
    );
    particles.current = index;

    gsap.fromTo(
      particles.material.uniforms.uProgress,
      { value: 0 },
      {
        value: 1,
        duration: 3,
        ease: "linear",
        onComplete: () => {
          particles.geometry.attributes.position = new THREE.BufferAttribute(
            models[particles.current].position,
            3
          );
          particles.geometry.setAttribute(
            "aSize",
            new THREE.BufferAttribute(models[particles.current].sizes, 1)
          );
        },
      }
    );
  };

  particles.morph0 = () => {
    particles.morph(0);
  };
  particles.morph1 = () => {
    particles.morph(1);
  };
  particles.morph2 = () => {
    particles.morph(2);
  };
  particles.morph3 = () => {
    particles.morph(3);
  };

  gui.add(particles, "morph0");
  gui.add(particles, "morph1");
  gui.add(particles, "morph2");
  gui.add(particles, "morph3");

  /**
   * Debug
   */

  gui
    .add(particles.material.uniforms.uProgress, "value")
    .min(0)
    .max(1)
    .step(0.001)
    .listen();

  gui.bu;
});

/**
 * Animate
 */
const tick = () => {
  // Update controls
  controls.update();

  // Render normal scene
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

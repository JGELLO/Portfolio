import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 1, 5);

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// light (VERY important or model will be black)
const light = new THREE.HemisphereLight(0xffffff, 0x444444, 2);
scene.add(light);

// loader
const loader = new GLTFLoader();

loader.load(
  'assets/boxers.glb',   // use forward slash
  function (gltf) {
    scene.add(gltf.scene);
  },
  undefined,
  function (error) {
    console.error(error);
  }
);

// animate
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

animate();

// resize fix
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

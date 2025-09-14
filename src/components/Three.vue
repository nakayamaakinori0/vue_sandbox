<template>
  <div ref="container" class="fixed w-full h-full top-0 left-0"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { GridHelper, PerspectiveCamera, Scene, WebGLRenderer, SphereGeometry, MeshBasicMaterial, Mesh, PointLight} from 'three';
// DOM
const container = ref(null);
// Three.js
const scene = new Scene();
const camera = new PerspectiveCamera();
const renderer = new WebGLRenderer();
const light = new PointLight();
// 初期化
const init = () => {
  if (container.value instanceof HTMLElement) {
    // DOMのサイズ取得
    const { clientWidth, clientHeight } = container.value;
    // 背景にグリッドを追加
    scene.add(new GridHelper())
    // 球体を追加
    const sphere = createSphere();
    scene.add(sphere);
    // ライトを追加
    light.color.setHex(0xffffff);
    light.position.set(10, 10, 10);
    scene.add(light);
    // カメラ設定
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    camera.position.set(10, 10, 0);
    camera.lookAt(0, 0, 0);
    // レンダラー設定
    renderer.setSize(clientWidth, clientHeight);
    renderer.setPixelRatio(clientWidth / clientHeight);
    container.value.appendChild(renderer.domElement);
    // 描画
    animate();
  }
};

// 描画
const animate = () => {
  const frame = () => {
    // 描画
    renderer.render(scene, camera);
    // 描画更新
    requestAnimationFrame(frame);
  };
  frame();
}

// マウント時に初期化して描画
onMounted(() => {
  init();
});

const createSphere = () => {
  const geometry = new SphereGeometry(3);
  const material = new MeshBasicMaterial();
  return new Mesh(geometry, material);
}

</script>

import * as THREE from 'three';
import { Tree } from './Tree.js';

export class World {
  constructor(scene) {
    this.scene = scene;
    this.trees = [];
    this.spawnRadius = 100;
    this.init();
  }

  init() {
    // Basic floor
    const groundGeo = new THREE.PlaneGeometry(1000, 1000);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x224422 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Initial trees
    for (let i = 0; i < 10; i++) {
      this.spawnTree(
        (Math.random() - 0.5) * 150,
        (Math.random() - 0.5) * 150
      );
    }
  }

  spawnTree(x, z) {
    const tree = new Tree(x, z);
    this.scene.add(tree.mesh);
    this.trees.push(tree);
  }

  update(playerPosition) {
    // Logic for procedural spawning based on player distance would go here
  }
}
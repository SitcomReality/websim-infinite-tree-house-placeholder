import * as THREE from 'three';

export class Tree {
  constructor(x, z) {
    this.mesh = new THREE.Group();
    this.mesh.position.set(x, 0, z);
    this.createModel();
  }

  createModel() {
    // Simple procedural tree placeholder
    const trunkHeight = 10 + Math.random() * 10;
    const trunkGeo = new THREE.CylinderGeometry(0.5, 1, trunkHeight, 8);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4d2926 });
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = trunkHeight / 2;
    trunk.castShadow = true;
    this.mesh.add(trunk);

    const foliageSize = 4 + Math.random() * 4;
    const foliageGeo = new THREE.SphereGeometry(foliageSize, 8, 8);
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2d5a27 });
    const foliage = new THREE.Mesh(foliageGeo, foliageMat);
    foliage.position.y = trunkHeight;
    foliage.castShadow = true;
    this.mesh.add(foliage);
    
    // Tiny placeholder platform (the start of the "house")
    const platformGeo = new THREE.BoxGeometry(4, 0.2, 4);
    const platformMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = trunkHeight * 0.7;
    this.mesh.add(platform);
  }
}
import * as THREE from 'three';
import { Input } from '../input/Input.js';

export class Player {
  constructor(camera, canvas) {
    this.camera = camera;
    this.input = new Input(canvas);
    this.velocity = new THREE.Vector3();
    this.moveSpeed = 15;
    this.lookSensitivity = 0.002;
    
    this.rotation = new THREE.Euler(0, 0, 0, 'YXZ');
    
    // Setup initial look
    this.camera.rotation.order = 'YXZ';
  }

  get position() {
    return this.camera.position;
  }

  update(dt) {
    const moveInput = this.input.getMoveInput();
    const lookInput = this.input.getLookInput();

    // Rotation
    this.rotation.y -= lookInput.x * this.lookSensitivity;
    this.rotation.x -= lookInput.y * this.lookSensitivity;
    this.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.rotation.x));
    
    this.camera.quaternion.setFromEuler(this.rotation);

    // Movement
    const direction = new THREE.Vector3();
    if (moveInput.z !== 0) direction.z = moveInput.z;
    if (moveInput.x !== 0) direction.x = moveInput.x;
    
    direction.applyQuaternion(this.camera.quaternion);
    direction.y = 0; // Keep movement on horizontal plane for now
    direction.normalize();

    this.camera.position.addScaledVector(direction, this.moveSpeed * dt);
    
    // Floating effect
    this.camera.position.y = 10 + Math.sin(Date.now() * 0.002) * 0.2;
  }
}
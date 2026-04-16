import nipplejs from 'nipplejs';

export class Input {
  constructor(canvas) {
    this.moveInput = { x: 0, z: 0 };
    this.lookInput = { x: 0, y: 0 };
    this.keys = {};
    this.isMobile = 'ontouchstart' in window;

    if (this.isMobile) {
      this.initMobile();
    } else {
      this.initDesktop(canvas);
    }
  }

  initDesktop(canvas) {
    window.addEventListener('keydown', (e) => this.keys[e.code] = true);
    window.addEventListener('keyup', (e) => this.keys[e.code] = false);

    canvas.addEventListener('click', () => {
      canvas.requestPointerLock();
    });

    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas) {
        this.lookInput.x = e.movementX;
        this.lookInput.y = e.movementY;
      }
    });
  }

  initMobile() {
    const options = {
      zone: document.body,
      mode: 'static',
      position: { left: '80px', bottom: '80px' },
      color: 'white'
    };
    this.joystick = nipplejs.create(options);
    this.joystick.on('move', (evt, data) => {
      this.moveInput.x = Math.cos(data.angle.radian) * data.force;
      this.moveInput.z = -Math.sin(data.angle.radian) * data.force;
    });
    this.joystick.on('end', () => {
      this.moveInput.x = 0;
      this.moveInput.z = 0;
    });
    
    // Simple swipe look for mobile
    let lastTouch = null;
    window.addEventListener('touchstart', e => { lastTouch = e.touches[0]; });
    window.addEventListener('touchmove', e => {
      if (lastTouch) {
        this.lookInput.x = (e.touches[0].clientX - lastTouch.clientX) * 10;
        this.lookInput.y = (e.touches[0].clientY - lastTouch.clientY) * 10;
        lastTouch = e.touches[0];
      }
    });
    window.addEventListener('touchend', () => { 
      lastTouch = null;
      this.lookInput.x = 0;
      this.lookInput.y = 0;
    });
  }

  getMoveInput() {
    if (this.isMobile) return this.moveInput;

    const input = { x: 0, z: 0 };
    if (this.keys['KeyW'] || this.keys['ArrowUp']) input.z = -1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) input.z = 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) input.x = -1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) input.x = 1;
    return input;
  }

  getLookInput() {
    const look = { ...this.lookInput };
    // Clear look input after reading to prevent drifting if no movement occurs
    if (!this.isMobile) {
      this.lookInput.x = 0;
      this.lookInput.y = 0;
    }
    return look;
  }
}
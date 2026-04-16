import { Engine } from './core/Engine.js';
import { World } from './world/World.js';
import { Player } from './entities/Player.js';

class App {
  constructor() {
    this.engine = new Engine();
    this.world = new World(this.engine.scene);
    this.player = new Player(this.engine.camera, this.engine.canvas);

    this.init();
  }

  init() {
    this.engine.start((deltaTime) => {
      this.player.update(deltaTime);
      this.world.update(this.player.position);
    });
  }
}

new App();
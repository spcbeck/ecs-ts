import { World } from '../ecs/World.ts';

export interface System {
    update(deltaTime: number): void;
}

export class Game {
    public world: World;
    public canvas: HTMLCanvasElement;
    public ctx: CanvasRenderingContext2D;
    
    private systems: System[] = [];
    private lastTime = 0;
    private isRunning = false;

    constructor(canvasId: string) {
        this.world = new World();
        this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
        if (!this.canvas) {
            throw new Error(`Canvas with id ${canvasId} not found`);
        }
        
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        const ctx = this.canvas.getContext('2d');
        if (!ctx) {
            throw new Error('Could not get 2D context');
        }
        this.ctx = ctx;

        // Handle resize
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    addSystem(system: System) {
        this.systems.push(system);
    }

    start() {
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame(this.loop.bind(this));
    }

    stop() {
        this.isRunning = false;
    }

    private loop(timestamp: number) {
        if (!this.isRunning) return;

        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        for (const system of this.systems) {
            system.update(deltaTime);
        }

        requestAnimationFrame(this.loop.bind(this));
    }
}

import type { Entity, ComponentType } from './types.ts';


export class World {
    private nextEntityId = 0;
    private entities: Set<Entity> = new Set();
    
    // Storage: Map<Entity, Map<ComponentType, ComponentInstance>>
    private components: Map<Entity, Map<ComponentType, any>> = new Map();

    /**
     * Creates a new unique Entity
     */
    createEntity(): Entity {
        const entity = this.nextEntityId++;
        this.entities.add(entity);
        this.components.set(entity, new Map());
        return entity;
    }

    /**
     * Adds a component to an entity
     */
    addComponent<T extends object>(entity: Entity, component: T): T {
        const componentMap = this.components.get(entity);
        if (!componentMap) {
            throw new Error(`Entity ${entity} does not exist`);
        }
        // Use the constructor as the key
        componentMap.set(component.constructor as ComponentType, component);
        return component;
    }

    /**
     * Retrieves a component from an entity
     */
    getComponent<T>(entity: Entity, type: ComponentType<T>): T | undefined {
        const componentMap = this.components.get(entity);
        return componentMap?.get(type);
    }

    /**
     * Checks if an entity has a specific component
     */
    hasComponent<T>(entity: Entity, type: ComponentType<T>): boolean {
        const componentMap = this.components.get(entity);
        return componentMap?.has(type) ?? false;
    }

    /**
     * Get all entities that have a specific set of components
     */
    query(types: ComponentType[]): Entity[] {
        const result: Entity[] = [];
        for (const entity of this.entities) {
            if (types.every(type => this.hasComponent(entity, type))) {
                result.push(entity);
            }
        }
        return result;
    }
}

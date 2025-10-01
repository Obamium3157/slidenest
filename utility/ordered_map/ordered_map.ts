import {Collection} from "./collection";

export class OrderedMap<T> {
    private readonly collection: Collection<T>;
    private readonly order: string[];

    constructor(collection: Collection<T> = {}, order: string[] = []) {
        this.collection = { ...collection };
        this.order = [...order];
    }

    getElementById(id: string): T | undefined {
        return this.collection[id];
    }


    getCollection(): Collection<T> {
        return { ...this.collection };
    }

    getOrder(): string[] {
        return [...this.order];
    }

    getNewOrderedMapWithRemoved(id: string): OrderedMap<T> {
        if (!(id in this.collection)) {
            return this;
        }

        const newColl: Collection<T> = { ...this.collection };
        delete newColl[id];

        const newOrder = this.order.filter(x => x !== id);

        return new OrderedMap(newColl, newOrder);
    }

    getNewOrderedMapWithPushed(id: string, element: T): OrderedMap<T> {
        const newColl: Collection<T> = { ...this.collection };
        const newOrder = [...this.order];

        if (!(id in newColl)) {
            newOrder.push(id);
        }

        newColl[id] = element;

        return new OrderedMap(newColl, newOrder);
    }

    getNewOrderedMapWithMoved(id: string, toIdx: number): OrderedMap<T> {
        const newOrder = [...this.order];
        const fromIdx = newOrder.indexOf(id);

        if (fromIdx === -1 || toIdx < 0 || toIdx > newOrder.length || fromIdx === toIdx) {
            return this;
        }

        newOrder.splice(fromIdx, 1);
        newOrder.splice(toIdx, 0, id);

        return new OrderedMap({ ...this.collection }, newOrder);
    }

    length(): number {
        return this.order.length;
    }
}
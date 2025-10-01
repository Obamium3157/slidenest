import {Collection} from "./collection";

export class OrderedMap<T> {
    private collection: Collection<T>;
    private order: string[];

    constructor(collection: Collection<T> = {}, order: string[] = []) {
        this.collection = { ...collection };
        this.order = [ ...order ];
    }

    getElementById(id: string): T {
        return this.collection[id];
    }


    getCollection(): Collection<T> {
        return this.collection;
    }

    getOrder(): string[] {
        return this.order;
    }

    empty() {
        this.collection = { };
        this.order = [];
    }

    pushBack(id: string, element: T) {
        this.collection = { ...this.collection, [id]: element };
        this.order = [ ...this.order, id ];
    }

    remove(id: string) {
        if (this.collection[id]) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { [id]: _, ...rest } = this.collection;
            this.collection = rest;
            this.order = this.order.filter((x) => x !== id);
        }
    }

    getNewOrderedMapWithRemoved(id: string): OrderedMap<T> {
        if (!this.collection[id]) {
            return this;
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [id]: _, ...rest } = this.collection;
        const newOrder = this.order.filter(x => x !== id);
        return new OrderedMap(rest, newOrder);
    }

    getNewOrderedMapWithPushed(id: string, element: T): OrderedMap<T> {
        const newColl = { ...this.collection };
        let newOrder = [ ...this.order ];

        if (!newColl[id]) {
            newOrder = [...newOrder, id];
        }
        newColl[id] = element;

        return new OrderedMap(newColl, newOrder);
    }

    getNewOrderedMapWithMoved(id: string, toIdx: number): OrderedMap<T> {
        const order = [...this.getOrder()];
        const fromIdx = order.indexOf(id);

        if (fromIdx === -1 || toIdx < 0 || toIdx >= order.length || fromIdx === toIdx) {
            return this;
        }

        order.splice(fromIdx, 1);
        order.splice(toIdx, 0, id);

        return new OrderedMap(this.getCollection(), order);
    }
}
export class Storage<T> {

    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {
        return this.items[index] as T;
    }

    getAllItems(): T[] {
        return this.items;
    }

    removeItem(index: number): void {
        this.items.splice(index, 1);
    }
}
export class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        return this.items[index];
    }
    getAllItems() {
        return this.items;
    }
    removeItem(index) {
        this.items.splice(index, 1);
    }
}
//# sourceMappingURL=Storage.js.map
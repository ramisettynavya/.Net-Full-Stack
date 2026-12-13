export function Required(target, key) {
    const store = `_${key}`;
    Object.defineProperty(target, key, {
        get() {
            return this[store];
        },
        set(v) {
            if (v === undefined || v === null || v === "") {
                console.log(`Validation failed: ${key} is required`);
                return;
            }
            this[store] = v;
            console.log(`Validation passed: ${key} = ${v}`);
        },
        enumerable: true,
        configurable: true,
    });
}
//# sourceMappingURL=Required.js.map
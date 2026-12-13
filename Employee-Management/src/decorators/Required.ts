export function Required(target: any, key: string) {
  const store = `_${key}`;
  Object.defineProperty(target, key, {
    get(this: any) {
      return this[store];
    },
    set(this: any, v: any) {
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
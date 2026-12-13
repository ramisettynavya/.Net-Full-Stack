export function LogMethod(target, name, desc) {
    const orig = desc.value;
    desc.value = function (...args) {
        console.log(`Method: ${name}`);
        console.log(`Executing ${name}()...`);
        return orig.apply(this, args);
    };
}
//# sourceMappingURL=LogMethod.js.map
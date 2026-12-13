export function LogMethod(target: any, name: string, desc: PropertyDescriptor) {
  const orig = desc.value;
  desc.value = function (this: any, ...args: any[]) {
    console.log(`Method: ${name}`);
    console.log(`Executing ${name}()...`);
    return orig.apply(this, args);
  };
}
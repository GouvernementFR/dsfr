const getSuper = (Parent, scope, key) => {
  let prototype = Parent.prototype;
  while (prototype) {
    const descriptor = Object.getOwnPropertyDescriptor(prototype, key);
    if (descriptor) return descriptor.get ? descriptor.get.call(scope) : descriptor.value;
    prototype = Object.getPrototypeOf(prototype);
  }
};

export default getSuper;

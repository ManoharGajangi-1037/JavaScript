const obj1 = { a: 1, b: { c: 2 } };
const obj2 = Object.assign({}, obj1);

console.log("--->", obj1.b === obj2.b);
const object1 = { a: 1, b: { c: 2 } };
const object2 = JSON.parse(JSON.stringify(object1));
console.log("--->", object1.b === object2.b);

interface IfnCall {
  <T>(fn: () => T, age: number): T;
}
const foo: IfnCall = (fn, age) => {
  return fn();
};
foo<string>(() => {
  return 'hello';
}, 18);
const res = foo<string>(() => {
  return 'hello';
}, 18);

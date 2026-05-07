# Why `unknown` is Safer than `any` in TypeScript

## Introduction

When learning TypeScript, many beginners use `any` because it removes type errors quickly. But in real-world projects, using `any` too much can create hidden bugs and make code difficult to maintain.

To solve this problem, TypeScript provides another type called `unknown`, which is considered much safer.

---

## Why `any` is Called a Type Safety Hole

The `any` type completely disables TypeScript type checking. It allows any kind of operation without showing errors.

```ts
let value: any = "Hello";

value.toUpperCase();
value.notExistMethod();
```

In this example, TypeScript will not show any error even though `notExistMethod()` does not exist.

This can cause runtime errors and unexpected problems in large applications. Because it breaks TypeScript’s type safety system, `any` is often called a **type safety hole**.

---

## Why `unknown` is Safer

The `unknown` type can also store any value, but TypeScript does not allow direct operations without checking the type first.

```ts
let value: unknown = "Hello";

if (typeof value === "string") {
  value.toUpperCase();
}
```

Here, TypeScript allows `toUpperCase()` only after confirming that the value is a string.

This makes the code safer and reduces bugs.

---

## What is Type Narrowing?

Type narrowing means checking the actual type of a variable before using it.

TypeScript uses checks like:

- `typeof`
- `instanceof`
- conditional checks

to narrow down the type.

Example:

```ts
function printValue(value: unknown) {
  if (typeof value === "number") {
    return value.toFixed(2);
  }

  return "Not a number";
}
```

In this example, TypeScript narrows `value` from `unknown` to `number` inside the `if` block.

---

## Conclusion

Using `any` may seem easier at first, but it removes the main advantage of TypeScript: type safety.

On the other hand, `unknown` encourages proper type checking and helps developers write safer, cleaner, and more reliable code.
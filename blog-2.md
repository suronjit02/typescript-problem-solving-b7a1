# How Generics Help Build Reusable and Type-Safe Code

## Introduction

Generics are one of the most powerful features in TypeScript. They help developers create reusable functions, classes, and components without losing type safety.

Instead of writing the same logic multiple times for different data types, generics allow one solution to work with many types.

---

## Problem Without Generics

Without generics, developers often write separate functions for different types.

```ts
function getString(value: string): string {
  return value;
}

function getNumber(value: number): number {
  return value;
}
```

Both functions do almost the same job, which creates unnecessary duplicate code.

---

## Using Generics

Generics solve this problem by allowing a function to work with different types dynamically.

```ts
function getValue<T>(value: T): T {
  return value;
}
```

Here, `T` represents a type that will be decided when the function is called.

Example:

```ts
getValue<string>("Hello");
getValue<number>(123);
```

The same function now works for both strings and numbers.

---

## Benefits of Generics

### Reusable Code

One generic function can handle multiple types, which reduces code duplication.

### Better Type Safety

TypeScript automatically keeps track of the correct type.

```ts
const result = getValue("TypeScript");
```

In this case, TypeScript understands that `result` is a string.

### Cleaner and Easier Maintenance

Generics make code more organized and easier to maintain in large projects.

---

## Conclusion

Generics help developers write flexible, reusable, and type-safe code in TypeScript. They reduce repetition, improve maintainability, and keep applications safer by preserving strong typing.
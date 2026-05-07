// solution 1
const filterEvenNumbers = (arr: number[]): number[] => {
  return arr.filter((num) => {
    return num % 2 === 0;
  });
};

// solution 2
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};

// solution 3
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
  if (typeof value === "string") {
    return "String";
  } else return "Number";
};

// solution 4
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};

// solution 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
  return { ...book, isRead: true };
};

// solution 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// solution 7
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((n) => arr2.includes(n));
};

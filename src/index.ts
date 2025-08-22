const tsString: string = 'string test'
console.log(tsString, typeof tsString);

const tsNumber: number = 150;
console.log(tsNumber, typeof tsNumber);

const tsBoolean: boolean = true;
console.log(tsBoolean, typeof tsBoolean);

const tsNull: null = null;
console.log(tsNull, typeof tsNull);

let tsAny: any = {key: 'hello'};
console.log(tsAny, typeof tsAny);

tsAny = 32
console.log(tsAny, typeof tsNull, "change to number");

tsAny = 'hello'
console.log(tsAny, typeof tsNull, "change to string");
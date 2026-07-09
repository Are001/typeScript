export function whatsMyte<T>(argument:T):T{
    return argument;
}

const amIString= whatsMyte<string> ('Hola Mundo.');
const amINumber = whatsMyte(100);
const amIArray = whatsMyte([1,2,3,4,5]);

console.log(amIString.split(' '));
console.log(amINumber.toFixed());
console.log(amIArray.join('-'));
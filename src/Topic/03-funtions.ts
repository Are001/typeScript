function addNumbers(a:number, b:number){
    return a+b;
}

const suma:number= addNumbers(2,3);
console.log({suma});

const resta= (a:number, b:number):number=>{
    return a-b;
}

function multiply(firsName:number, secondNumber?:number, base:number=2){
    return firsName * base;
} 
const resultado:number= resta(2,3);
const resultado1:number = multiply(2);

console.log({resultado},{resultado1});

interface Character{
    name:string;
    hp:number;
    showHp: ()=> void;
}
const character = (character:Character, amount:number)=>{
    character.hp +=amount;
}

const strider: Character={
    name:'Josh',
    hp:150,
    showHp() {
        console.log(`Puntos de vida${this.hp}`);
    },
}
character(strider, 20)
strider.showHp();
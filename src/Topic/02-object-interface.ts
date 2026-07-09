const skills:string[]=['Knitting','Baking','Hiking','Cycling'];
interface Character{
    name:string;
    age:number;
    skills:string[];
    homeTown?:string;
}

const  people:Character ={
    name:'Josh',
    age: 36,
    skills:['Knitting', 'Baking']
}

console.table(people);
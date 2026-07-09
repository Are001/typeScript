interface Character{
    name:string;
    age:number;
    color:string;
    power:Power;
}

interface Power{
    skiller:string;
    blow: number;
}

const character: Character={
    name: "Diana",
    age: 40,
    color: "gray",
    power: {
        skiller: "reading",
        blow:50
    }
}

const {color, power }= character;
console.log(color);

const {skiller}= power;
console.log(skiller);

//destructuracion de arreglo
const [,,, misato ]:string[] = ['Shuinji','Rei', 'Asuka','Misato']
console.log('Personaje 4:',misato )
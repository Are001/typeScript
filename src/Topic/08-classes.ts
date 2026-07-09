export class Person{
    public name:string;
    private address: string;

    constructor(){
        this.name='ALEX';
        this.address = 'Israel';
    }
}

export class Hero extends Person{
    public alterEgo:string;
    public age: number;
    public realName: string;
    constructor( 
        alterEgo: string,
        age: number,
        realName: string
    ){
        super()
        this.alterEgo = alterEgo;
        this.age = age;
        this.realName = realName;
    }

}
const ironman = new Hero('Iroman', 46, 'Tony');
console.log(ironman)
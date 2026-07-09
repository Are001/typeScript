export interface Passenger{
    name:string;
    children?: string[];
}

const Passenger1: Passenger={
    name:'Emiliano',
}

const Passenger2: Passenger={
    name:'Caty',
    children:['Natalia','Eli']
}

const printChildren = (Passenger:Passenger)=>{
    const howManyChildren = Passenger.children?.length ||0 ;
    console.log(howManyChildren)
}

printChildren(Passenger1)
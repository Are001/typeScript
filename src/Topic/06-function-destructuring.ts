export interface Product{
    descripcion:string;
    price:number;

}

const phone:Product={
    descripcion: "Poco",
    price: 2500
}
 const table:Product={
     descripcion: "iPad",
     price: 1500
 }

 interface TaxCalculationOptions{
    tax: number;
    products:Product[];
 }

 //esta funcion va a retornar un areglo de números.
 //function taxCalculation(options:TaxCalculationOptions):number[]{
 export function taxCalculation(options:TaxCalculationOptions):[number,number]{   
    const{tax, products}=options;
    let total= 0;

    products.forEach(({price})=>{
        total+= price;
    })
    return [total, total* tax];
 }

 const shoppingCart=[phone, table];
 const tax=0.15;

 const [total, taxI] = taxCalculation({
     tax,
     products: shoppingCart,
 });

 console.log(total);
 console.log(taxI);

 //destructuring
 const[price]:Product[]=shoppingCart;
 console.log('este es el precio: ', price);
 console.log('este es el precio: ', price);

 const empleado = {
  nombre: "Pedro",
  direccion: {
    ciudad: "Monterrey",
    pais: "México"
  }
};

const {
  direccion: { ciudad, pais }
} = empleado;

console.log(ciudad); // Monterrey
console.log(pais);   // México
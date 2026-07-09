import type {Product} from'./06-function-destructuring';
import  { taxCalculation} from './06-function-destructuring'
const shopping:Product[]=[
    {
        descripcion: 'Nokia',
        price:100
    },

    {
        descripcion:'iPad',
        price:150
    }
];

const[total, tax]=taxCalculation({
   tax:0.15,
  products: shopping,
});

console.log(total);
console.log(tax)
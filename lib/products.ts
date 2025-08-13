export type Product={id:string;name:string;description:string;price:number;image:string;};
export const products:Product[]=[
{id:'sku_basic_tee',name:'Basic Tee',description:'Soft cotton tee for everyday wear.',price:1999,image:'/images/tee.jpg'},
{id:'sku_hoodie',name:'Cozy Hoodie',description:'Warm hoodie with a minimalist logo.',price:4999,image:'/images/hoodie.jpg'},
{id:'sku_cap',name:'Classic Cap',description:'Adjustable cap with curved brim.',price:1499,image:'/images/cap.jpg'}
];
export function getProductById(id:string){return products.find(p=>p.id===id);}

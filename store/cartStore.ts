import { create } from 'zustand';
export type CartItem={id:string;name:string;price:number;quantity:number;};
type CartState={items:CartItem[];add:(item:Omit<CartItem,'quantity'>,qty?:number)=>void;remove:(id:string)=>void;updateQty:(id:string,qty:number)=>void;clear:()=>void;total:()=>number;};
export const useCart=create<CartState>((set,get)=>({
 items:[],
 add:(item,qty=1)=>set(state=>{const ex=state.items.find(i=>i.id===item.id);return ex?{items:state.items.map(i=>i.id===item.id?{...i,quantity:i.quantity+qty}:i)}:{items:[...state.items,{...item,quantity:qty}]};}),
 remove:(id)=>set(state=>({items:state.items.filter(i=>i.id!==id)})),
 updateQty:(id,qty)=>set(state=>({items:state.items.map(i=>i.id===id?{...i,quantity:Math.max(1,qty)}:i)})),
 clear:()=>set({items:[]}),
 total:()=>get().items.reduce((s,i)=>s+i.price*i.quantity,0),
}));

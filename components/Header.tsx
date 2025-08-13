import Link from 'next/link';import { useCart } from '../store/cartStore';
export default function Header(){const items=useCart(s=>s.items);const count=items.reduce((n,i)=>n+i.quantity,0);
return(<header className="bg-white border-b mb-6"><div className="container py-4 flex items-center justify-between"><Link href="/" className="text-xl font-semibold">Shop</Link><nav className="flex items-center gap-6"><Link href="/" className="hover:underline">Products</Link><Link href="/cart" className="hover:underline">Cart ({count})</Link></nav></div></header>);}

import type { NextApiRequest, NextApiResponse } from 'next';import Stripe from 'stripe';import { getProductById } from '../../lib/products';
const stripeSecret=process.env.STRIPE_SECRET_KEY;const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';
if(!stripeSecret){console.warn('STRIPE_SECRET_KEY is not set. Checkout will fail until configured.');}
const stripe=new Stripe(stripeSecret,{apiVersion:'2024-06-20'});
export default async function handler(req:NextApiRequest,res:NextApiResponse){ if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
 try{ const body=req.body as {items:Array<{id:string;quantity:number}>}; if(!body?.items?.length) return res.status(400).json({error:'No items'});
  const line_items=body.items.map(({id,quantity})=>{ const product=getProductById(id); if(!product) throw new Error(`Unknown product id: ${id}`); return { price_data:{currency:'usd',product_data:{name:product.name},unit_amount:product.price}, quantity:Math.max(1,Math.min(99,quantity||1)), adjustable_quantity:{enabled:true,minimum:1,maximum:99} }; });
  const session=await stripe.checkout.sessions.create({ mode:'payment', line_items, success_url:`${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`, cancel_url:`${siteUrl}/cancel`, payment_method_types:['card'] });
  return res.status(200).json({sessionId:session.id});
 }catch(e:any){ console.error(e); return res.status(500).json({error:e.message}); }
}

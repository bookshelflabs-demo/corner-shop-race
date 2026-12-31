import { createServer } from 'node:http';
import { createCheckout } from './checkout.js';
import { createGateway } from './gateway.js';

const gateway = createGateway();
const checkout = createCheckout({ gateway });
let nextOrder = 1000;

const page = () => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Corner Shop</title>
<style>body{margin:0;font:16px/1.5 ui-sans-serif,system-ui;background:#fafafa;color:#111}main{max-width:390px;margin:0 auto;padding:32px 20px}
.card{background:#fff;border:1px solid #e4e4e7;border-radius:16px;padding:20px}h1{font-size:24px;margin:0 0 16px}
.row{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f4f4f5}.total{font-weight:700;border:0}
button{width:100%;margin-top:16px;padding:16px;border:0;border-radius:12px;background:#111;color:#fff;font:600 17px ui-sans-serif,system-ui}</style>
<main><h1>Checkout</h1><form class="card" method="post" action="/pay">
<div class="row"><span>Stoneware mug</span><span>€18</span></div><div class="row"><span>Filter coffee, 250 g</span><span>€12</span></div>
<div class="row total"><span>Total</span><span>€30</span></div><button>Pay €30</button></form></main></html>`;

createServer(async (request, response) => {
  if (request.url === '/healthz') return response.end('ok');
  if (request.method === 'POST' && request.url === '/pay') {
    nextOrder += 1;
    const receipt = await checkout.pay({ id: `order-${nextOrder}`, amount: 3000 });
    return response.end(`Paid. Your receipt number is ${receipt.number}.`);
  }
  response.setHeader('content-type', 'text/html; charset=utf-8');
  response.end(page());
}).listen(process.env.PORT || 8080);

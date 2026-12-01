(async()=>{const b=document.body.dataset,m=(b.match||"").toLowerCase().split(",").filter(Boolean);
let l=await getProducts();
if(m.length)l=l.filter(p=>m.some(k=>(p.cat||"").toLowerCase().includes(k)));
if(b.sort=="off")l.sort((x,y)=>pct(y)-pct(x));
$("#grid").innerHTML=l.map(card).join("")||"<p style='text-align:center;color:var(--m)'>Jaldi naye bags aa rahe hain. WhatsApp par puchein.</p>";
footer();fx()})();

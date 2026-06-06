
const products=[
{id:1,name:'RGB Keyboard',price:89,category:'Gaming',img:'https://picsum.photos/400?1'},
{id:2,name:'Gaming Mouse',price:59,category:'Gaming',img:'https://picsum.photos/400?2'},
{id:3,name:'Smart Watch',price:149,category:'Tech',img:'https://picsum.photos/400?3'},
{id:4,name:'Gaming Headset',price:99,category:'Gaming',img:'https://picsum.photos/400?4'},
{id:5,name:'Mechanical Keyboard Pro',price:129,category:'Tech',img:'https://picsum.photos/400?5'}
];

function render(items=products){
 const box=document.getElementById('products');
 if(!box) return;
 box.innerHTML=items.map(p=>`
 <div class='card'>
 <img src='${p.img}'>
 <h3>${p.name}</h3>
 <p>$${p.price}</p>
 <a href='product.html?id=${p.id}'><button class='btn'>View Product</button></a>
 </div>`).join('');
}

function filterCategory(cat){
 render(cat==='all'?products:products.filter(x=>x.category===cat));
}

const search=document.getElementById('search');
if(search){
 render();
 search.addEventListener('input',e=>{
 render(products.filter(p=>p.name.toLowerCase().includes(e.target.value.toLowerCase())));
 });
}

const id=new URLSearchParams(location.search).get('id');
if(id && document.getElementById('productPage')){
 const p=products.find(x=>x.id==id);
 document.getElementById('productPage').innerHTML=`
 <div class='gallery'>
 <img src='${p.img}'>
 <div>
 <h1>${p.name}</h1>
 <h2>$${p.price}</h2>
 <label>Color</label>
 <select><option>Black</option><option>White</option></select><br><br>
 <label>Variant</label>
 <select><option>Standard</option><option>Pro</option></select><br><br>
 <button class='btn' onclick='addToCart(${p.id})'>Add To Cart</button>
 </div></div>`;
}

function addToCart(id){
 const cart=JSON.parse(localStorage.getItem('cart')||'[]');
 cart.push(id);
 localStorage.setItem('cart',JSON.stringify(cart));
 alert('Added to cart');
}

if(document.getElementById('cartPage')){
 const ids=JSON.parse(localStorage.getItem('cart')||'[]');
 let total=0;
 document.getElementById('cartPage').innerHTML=ids.map(id=>{
   const p=products.find(x=>x.id===id);
   if(!p) return '';
   total+=p.price;
   return `<div class='card'>${p.name} - $${p.price}</div>`;
 }).join('')+`<h2>Total: $${total}</h2>`;
}

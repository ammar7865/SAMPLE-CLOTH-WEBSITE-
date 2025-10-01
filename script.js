// script.js (fixed)

// Sample products with local image references — ALL ids unique, prices numeric
let products = [
  { id: 1, name:"Red T-Shirt",    price: 499,  sizes:["S","M","L"],         image:"redt.png" },
  { id: 2, name:"Blue Jeans",     price: 899,  sizes:["M","L"],            image:"bluej.jpg" },
  { id: 3, name:"Black Jacket",   price:1299,  sizes:["L","XL"],           image:"bluejacket.jpg" },
  { id: 4, name:"White Shirt",    price: 699,  sizes:["S","M","L"],         image:"whitet.jpg" },
  { id: 5, name:"Yellow Dress",   price:1099,  sizes:["M","L"],            image:"yellowdress.jpg" },
  { id: 6, name:"Lehenga choli",price: 499,  sizes:["S","M","L","XL"],   image:"choli.jpg" },
  { id: 7, name:"Designer wedding saree",  price:1299,  sizes:["M","L","XL"],        image:"saree.jpg" },
  { id: 8, name:"Leggings for gym",     price:2499,  sizes:["Free Size"],         image:"leggings.jpg" }
];

let cart = 0;

function showProducts(data = products) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  data.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    // fallback image (via placeholder) if src fails
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/400?text=Image+Not+Found'">
      <div class="info">
        <h3>${p.name}</h3>
        <p>₹${p.price.toLocaleString('en-IN')}</p>
        <select id="size${p.id}">${p.sizes.map(s => `<option>${s}</option>`).join('')}</select>
        <br>
        <button class="add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="book-later" onclick="bookNow(${p.id})">Book & Pay Later</button>
        <button class="book-pay" onclick="payOnline(${p.id})">Book & Pay Now</button>
      </div>
    `;
    grid.appendChild(div);
  });
}

function addToCart(id){
  cart++;
  const el = document.getElementById("cartCount");
  if (el) el.innerText = cart;
  alert("Added to cart!");
}

function bookNow(id){
  alert("Booked! Pay at shop.");
}

function payOnline(id){
  alert("Redirecting to UPI/payment link...");
}

function searchProducts(){
  const queryEl = document.getElementById("searchInput");
  const q = queryEl ? queryEl.value.toLowerCase() : "";
  const filtered = products.filter(p => p.name.toLowerCase().includes(q));
  showProducts(filtered);
}

// make sure search input exists before attaching listener
const searchEl = document.getElementById("searchInput");
if (searchEl) searchEl.addEventListener("keyup", searchProducts);

showProducts();

function scrollToProducts(){
  const target = document.getElementById("productGrid");
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}




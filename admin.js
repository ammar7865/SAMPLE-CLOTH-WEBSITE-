// ---------------- Products Array ----------------
let products = [];

// Load products from localStorage if available
function loadProducts() {
  const stored = localStorage.getItem("clothshopProducts");
  if(stored) products = JSON.parse(stored);
}
loadProducts();
updateRemoveOptions();

// ---------------- Hero Banner ----------------
function updateHero() {
  const file = document.getElementById("heroUpload").files[0];
  if(!file){ alert("Select an image!"); return; }
  
  const reader = new FileReader();
  reader.onload = function(e){
    localStorage.setItem("heroImage", e.target.result);
    alert("Hero image updated!");
  }
  reader.readAsDataURL(file);
}

// ---------------- Add New Product ----------------
function addProduct() {
  const name = document.getElementById("newName").value.trim();
  const price = parseFloat(document.getElementById("newPrice").value);
  const sizes = document.getElementById("newSizes").value.split(",").map(s=>s.trim());
  const file = document.getElementById("newImage").files[0];

  if(!name || !price || !sizes.length || !file){ alert("Fill all fields!"); return; }

  const reader = new FileReader();
  reader.onload = function(e){
    const newProduct = {
      id: products.length ? products[products.length-1].id + 1 : 1,
      name:name,
      price:price,
      sizes:sizes,
      image:e.target.result
    };
    products.push(newProduct);
    localStorage.setItem("clothshopProducts", JSON.stringify(products));
    updateRemoveOptions();
    alert("Product added!");

    // Clear inputs
    document.getElementById("newName").value="";
    document.getElementById("newPrice").value="";
    document.getElementById("newSizes").value="";
    document.getElementById("newImage").value="";
  }
  reader.readAsDataURL(file);
}

// ---------------- Remove Product ----------------
function updateRemoveOptions() {
  const select = document.getElementById("removeSelect");
  select.innerHTML = "";
  products.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.text = p.name;
    select.appendChild(opt);
  });
}

function removeProduct() {
  const id = parseInt(document.getElementById("removeSelect").value);
  products = products.filter(p => p.id !== id);
  localStorage.setItem("clothshopProducts", JSON.stringify(products));
  updateRemoveOptions();
  alert("Product removed!");
}

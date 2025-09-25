// Product List

//const products = [
//  { id: 1, name: "Red Dress", price: 1200, image: "images/Red.dress.jpg", description: "Stylish red dress for parties." },
//  { id: 2, name: "Hand Bag", price: 1800, image: "images/Hand bag.avif", description: "Trendy leather handbag." },
//  { id: 3, name: "Smart Watch", price: 2500, image: "images/Smart watch.jpg", description: "Latest smartwatch with features." },
//  { id: 4, name: "Running Shoes", price: 2200, image: "images/Running shoes.webp", description: "Comfortable running shoes." },
//  { id: 5, name: "Casual Shirt", price: 1500, image: "images/casual-shirt.webp", description: "Cool cotton casual shirt." },
// { id: 6, name: "Jeans", price: 2000, image: "images/jeans.avif", description: "Trendy blue jeans." }, 
  
//];// Product List
const products = [
  { id: 1, name: "Red Dress", price: 1200, image: "images/Red.dress.jpg", description: "Stylish red dress for parties.", category: "clothes" },
  { id: 2, name: "Hand Bag", price: 1800, image: "images/Hand bag.avif", description: "Trendy leather handbag.", category: "bags" },
  { id: 3, name: "Smart Watch", price: 2500, image: "images/Smart watch.jpg", description: "Latest smartwatch with features.", category: "electronics" },
  { id: 4, name: "Running Shoes", price: 2200, image: "images/Running shoes.webp", description: "Comfortable running shoes.", category: "shoes" },
  
];



 //Load Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
 document.getElementById("cartCount").textContent = cart.length;
}

document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  displayCart();
});





// Display Featured Products (Home Page)
function displayFeaturedProducts() {
  const container = document.getElementById("featuredProducts");
  if (!container) return;
  let html = "";
  products.slice(0, 4).forEach(p => {
    html += `
      <div class="col-md-3">
        <div class="card h-100">
          <img src='${p.image}' class="card-img-top" alt="${p.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">₹${p.price}</p>
            <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>`;
  });
  container.innerHTML = html;


  function filterByCategory(category) {
  localStorage.setItem("selectedCategory", category);
  window.location.href = "shop.html";
}

}
// Display Products (Shop Page)
function displayProducts(containerId, category = null) {
  const container = document.getElementById(containerId);
  container.innerHTML=''
  if (!container) return;

  let html = "";
  let filtered = category ? products.filter(p => p.category === category) : products;
  console.log(category);

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found in this category.</p>";
    return;
  }

  filtered.forEach(p => {
    html += `
      <div class="col-md-4">
        <div class="card h-100">
          <img src='${p.image}' class="card-img-top" alt="${p.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">₹${p.price}</p>
            <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>`;
  });

  container.innerHTML = html;
}




// Display Products (Shop Page)
//function displayProducts(containerId) {
  //const container = document.getElementById(containerId);
  //if (!container) return;
  //let html = "";
  //products.forEach(p => {
   // html += `
     // <div class="col-md-4">
       // <div class="card h-100">
        //  <img src='${p.image}' class="card-img-top" alt="${p.name}">
         // <div class="card-body text-center">
          //  <h5 class="card-title">${p.name}</h5>
         //   <p class="card-text">₹${p.price}</p>
          //  <button class="btn btn-outline-primary" onclick="viewProduct(${p.id})">View Details</button>
          //</div>
        //</div>
      //</div>`;
  //});
  //container.innerHTML = html;
//}

// View Product in Modal
function viewProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalPrice").textContent = product.price;
  const addBtn = document.getElementById("addToCartBtn");
  addBtn.onclick = () => addToCart(product.id);
  const modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart.push(product);
  saveCart();
  loadCart();
  alert("Added to cart!");
}

// Display Cart Items
function displayCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cartTotal").textContent = 0;
    return;
  }
  let html = `<ul class="list-group">`;
  let total = 0;

  cart.forEach((item, index) => {
    total += Number(item.price);
    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <img src='${item.image}' width="50" class="me-2"> ${item.name} - ₹${item.price}
        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">Remove</button>
      </li>`;
  });
  html += `</ul>`;
  container.innerHTML = html;
  console.log(total)
  console.log(typeof total)
  document.getElementById("cartTotal").textContent = total;
}

document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card"); // get the parent card
    const img = card.querySelector("img").getAttribute("src"); // get image src
    console.log("image",img)

    const product = {
      name: btn.getAttribute("data-name"),
      price: btn.getAttribute("data-price"),
      image: img // ✅ save image
    };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    console.log("added")
    updateCartCount();
    alert(product.name + " added to cart!");
  });
});


document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card"); // get the parent card
    const img = card.querySelector("img").getAttribute("src"); // get image src

    const product = {
      name: btn.getAttribute("data-name"),
      price: btn.getAttribute("data-price"),
      image: img // ✅ save image
    };

    console.log(product) 

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(product.name + " added to cart!");
  });
});


// Remove Item
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  loadCart();
  displayCart();
}

//function displayProducts(containerId, category = null) {
//  const container = document.getElementById(containerId);
//  if (!container) return;
//  let html = "";
//  let filtered = category ? products.filter(p => p.category === category) : products;

//  if (filtered.length === 0) {
 //   container.innerHTML = "<p>No products found in this category.</p>";
//    return;
//  }

 // filtered.forEach(p => {
 //   html += `
 //     <div class="col-md-4">
  //      <div class="card h-100">
 //         <img src='${p.image}' class="card-img-top" alt="${p.name}">
  //        <div class="card-body text-center">
   //         <h5 class="card-title">${p.name}</h5>
   //         <p class="card-text">₹${p.price}</p>
   //         <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
    //      </div>
   //     </div>
   //   </div>`;
 // });
 // container.innerHTML = html;
//}

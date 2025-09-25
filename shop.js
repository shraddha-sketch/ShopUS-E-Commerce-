// 🛒 Cart management
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.length;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const img = card.querySelector("img").getAttribute("src");

      const product = {
        image: img,
        name: btn.getAttribute("data-name"),
        price: btn.getAttribute("data-price")
      };

      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert(product.name + " added to cart!");
    });
  });
});



// Search filter
document.getElementById("searchBar").addEventListener("keyup", function () {
  let query = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let title = card.querySelector(".card-title").textContent.toLowerCase();
    let desc = card.querySelector(".card-text").textContent.toLowerCase();

    if (title.includes(query) || desc.includes(query)) {
      card.parentElement.style.display = "block"; // show
    } else {
      card.parentElement.style.display = "none"; // hide
    }
  });
});


// 🌙 Dark Mode
document.getElementById("darkModeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});

// Dark mode styles
const style = document.createElement("style");
style.innerHTML = `
  .dark-mode {
    background: #121212;
    color: #eee;
  }
  .dark-mode .card {
    background: #1e1e1e;
    color: #fff;
  }
  .dark-mode footer {
    background: #000;
  }
`;
document.head.appendChild(style);


// 🔍 Search Filter
document.addEventListener("DOMContentLoaded", function () {
  let searchQuery = localStorage.getItem("searchQuery");
  let products = document.querySelectorAll(".card");

  if (searchQuery && searchQuery.trim() !== "") {
    searchQuery = searchQuery.toLowerCase();
    products.forEach(product => {
      let name = product.querySelector(".card-title").textContent.toLowerCase();
      let parentCol = product.closest(".col-md-3"); // get the column wrapper
      if (!name.includes(searchQuery)) {
        parentCol.style.display = "none";  // hide whole column
      } else {
        parentCol.style.display = "block"; // ensure match is visible
      }
    });
  } else {
    console.log("no products");
  }

  localStorage.removeItem("searchQuery");
});


// 🏷️ Shop page category filter (future use)
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  const selectedCategory = localStorage.getItem("selectedCategory");
  if (selectedCategory) {
    displayProducts("shopProducts", selectedCategory);
    localStorage.removeItem("selectedCategory");
  } else {
    displayProducts("shopProducts");
  }
});

// Dummy functions to prevent errors if not defined
function loadCart() {
  console.log("loadCart() called");
}
function displayProducts(containerId, selectedCategory) {
  console.log("displayProducts() called for:", selectedCategory || "all");
}


document.addEventListener("DOMContentLoaded", function() {
  let selectedCategory = localStorage.getItem("selectedCategory");
  let searchQuery = localStorage.getItem("searchQuery");

  let products = document.querySelectorAll(".product-card");

  products.forEach(product => {
    let category = product.getAttribute("data-category");
    let title = product.querySelector(".card-title").textContent.toLowerCase();

    let matchCategory = !selectedCategory || category === selectedCategory;
    let matchSearch = !searchQuery || title.includes(searchQuery.toLowerCase());

    if (matchCategory && matchSearch) {
      product.style.display = "block"; // show
    } else {
      product.style.display = "none"; // hide
    }
  });

  // Clear filters after loading (optional)
  localStorage.removeItem("selectedCategory");
  localStorage.removeItem("searchQuery");
});



document.addEventListener("DOMContentLoaded", function() {
  let selectedCategory = localStorage.getItem("selectedCategory");
  let products = document.querySelectorAll(".product-card");

  if (selectedCategory) {
    products.forEach(product => {
      let category = product.getAttribute("data-category");
      if (category === selectedCategory) {
        product.style.display = "block"; // show
      } else {
        product.style.display = "none"; // hide
      }
    });
    
  }
});





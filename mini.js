
var products = [
  { id: 1, name: "Smartphone",  category: "Electronics", price: 15000, image: "📱", description: "A basic smartphone with a good camera." },
  { id: 2, name: "Headphones",  category: "Electronics", price: 1200,  image: "🎧", description: "Comfortable headphones with clear sound." },
  { id: 3, name: "T-Shirt",     category: "Clothing",    price: 500,   image: "👕", description: "Soft cotton t-shirt." },
  { id: 4, name: "Shoes",       category: "Clothing",    price: 2000,  image: "👟", description: "Light shoes for daily use." },
  { id: 5, name: "Story Book",  category: "Books",       price: 300,   image: "📖", description: "An interesting story book for all ages." },
  { id: 6, name: "Notebook",    category: "Books",       price: 80,    image: "📓", description: "200 pages ruled notebook." }
];

var cart = [];   


function showProducts(list) {
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    html += "<div class='product'>" +
              "<div class='product-image'>" + p.image + "</div>" +
              "<h3>" + p.name + "</h3>" +
              "<p>Rs. " + p.price + "</p>" +
              "<button onclick='showDetails(" + p.id + ")'>View Details</button>" +
              "<button onclick='addToCart(" + p.id + ")'>Add to Cart</button>" +
            "</div>";
  }
  document.getElementById("product-list").innerHTML = html;
}


function filterProducts(category) {
  if (category == "All") {
    showProducts(products);
  } else {
    var filtered = [];
    for (var i = 0; i < products.length; i++) {
      if (products[i].category == category) {
        filtered.push(products[i]);
      }
    }
    showProducts(filtered);
  }
}


function showDetails(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      var p = products[i];
      document.getElementById("product-details").innerHTML =
        "<div class='product-image'>" + p.image + "</div>" +
        "<h3>" + p.name + "</h3>" +
        "<p>Category: " + p.category + "</p>" +
        "<p>Price: Rs. " + p.price + "</p>" +
        "<p>" + p.description + "</p>" +
        "<button onclick='addToCart(" + p.id + ")'>Add to Cart</button>";
    }
  }
  location.href = "#details";   
}


function addToCart(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      cart.push(products[i]);
    }
  }
  showCart();
}


function removeFromCart(index) {
  cart.splice(index, 1);
  showCart();
}


function showCart() {
  var html = "";
  var total = 0;

  if (cart.length == 0) {
    html = "Your cart is empty.";
  } else {
    for (var i = 0; i < cart.length; i++) {
      html += "<p>" + cart[i].image + " " + cart[i].name + " - Rs. " + cart[i].price +
              " <button onclick='removeFromCart(" + i + ")'>Remove</button></p>";
      total = total + cart[i].price;
    }
  }

  document.getElementById("cart-items").innerHTML = html;
  document.getElementById("cart-total").innerHTML = total;
  document.getElementById("cart-count").innerHTML = cart.length;
}

showProducts(products);
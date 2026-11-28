
var names = ["Phone", "Earphones", "T-Shirt", "Jeans", "Novel", "Notebook"];
var types = ["Mobile", "Mobile", "Clothes", "Clothes", "Books", "Books"];
var prices = [12000, 800, 450, 1100, 250, 60];
var pictures = ["📱", "🎧", "👕", "👖", "📕", "📓"];
var infos = [
  "Phone with good camera and battery.",
  "Earphones with clear sound.",
  "Cotton t-shirt, many sizes.",
  "Blue jeans, strong cloth.",
  "A nice story novel.",
  "Notebook with 200 pages."
];


var cart = [];


function showPage(page) {
  document.getElementById("home").style.display = "none";
  document.getElementById("categories").style.display = "none";
  document.getElementById("products").style.display = "none";
  document.getElementById("details").style.display = "none";
  document.getElementById("cart").style.display = "none";

  document.getElementById(page).style.display = "block";
}


function showCategory(type) {
  var text = "";
  for (var i = 0; i < names.length; i++) {
    if (types[i] == type) {
      text = text + productBox(i);
    }
  }
  document.getElementById("productList").innerHTML = text;
  showPage("products");
}


function showAll() {
  var text = "";
  for (var i = 0; i < names.length; i++) {
    text = text + productBox(i);
  }
  document.getElementById("productList").innerHTML = text;
  showPage("products");
}


function productBox(i) {
  return "<div class='product'>" +
         "<div class='picture'>" + pictures[i] + "</div>" +
         "<h3>" + names[i] + "</h3>" +
         "<p>Rs. " + prices[i] + "</p>" +
         "<button onclick='showDetails(" + i + ")'>Details</button>" +
         "<button onclick='addToCart(" + i + ")'>Add</button>" +
         "</div>";
}


function showDetails(i) {
  document.getElementById("detailBox").innerHTML =
    "<div class='picture'>" + pictures[i] + "</div>" +
    "<h3>" + names[i] + "</h3>" +
    "<p>Type: " + types[i] + "</p>" +
    "<p>Price: Rs. " + prices[i] + "</p>" +
    "<p>" + infos[i] + "</p>" +
    "<button onclick='addToCart(" + i + ")'>Add to Cart</button>";
  showPage("details");
}


function addToCart(i) {
  cart.push(i);
  showCart();
  alert(names[i] + " added to cart");
}


function removeItem(position) {
  cart.splice(position, 1);
  showCart();
}


function showCart() {
  var text = "";
  var total = 0;

  for (var k = 0; k < cart.length; k++) {
    var p = cart[k];
    text = text + "<p>" + names[p] + " - Rs. " + prices[p] +
           " <button onclick='removeItem(" + k + ")'>Remove</button></p>";
    total = total + prices[p];
  }

  if (cart.length == 0) {
    text = "<p>Cart is empty</p>";
  }

  document.getElementById("cartList").innerHTML = text;
  document.getElementById("total").innerHTML = total;
  document.getElementById("count").innerHTML = cart.length;
}

showCart();
showPage("home");
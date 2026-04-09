function shopNow() {
  alert("Welcome to AUGUST Women's Collection!");
}

function addCart() {
  alert("Added to cart 🛒");
}

/*----------shop.html----------*/
// SHOW TOPS
function showDress() {
  document.getElementById("products").innerHTML =
    "<div>" +
    "<img src='https://www.forevernew.co.in//pub/media/catalog/product/3/0/30272902_f.jpg?width=1046&height=1118&store=default&image-type=image'>" +
    "<p>Pleated Dress - Rs.1000</p>" +
    "</div>" +
    "<div>" +
    "<img src='https://www.forevernew.co.in//pub/media/catalog/product/3/0/30274902_f_1.jpg?width=1046&height=1118&store=default&image-type=image'>" +
    "<p>Cape White Dress - Rs.1200</p>" +
    "</div>";
}

// SHOW BAGS
function showBags() {
  document.getElementById("products").innerHTML =
    "<div>" +
    "<img src='https://www.charleskeith.in/dw/image/v2/BCWJ_PRD/on/demandware.static/-/Sites-in-products/default/dw93c64182/images/hi-res/2023-L7-CK2-80701360-60-3.jpg?sw=756&sh=1008'>" +
    "<p>Chain Handbag - Rs.1500</p>" +
    "</div>" +
    "<div>" +
    "<img src='https://www.charleskeith.in/dw/image/v2/BCWJ_PRD/on/demandware.static/-/Sites-in-products/default/dwcd2a10b5/images/hi-res/2026-L2-CK2-10151623-A-13-1.jpg?sw=756&sh=1008s'>" +
    "<p>Bucket Bag - Rs.1700</p>" +
    "</div>";
}

//SHOW SLIPPERS
function showHeels() {
  document.getElementById("products").innerHTML =
    "<div>" +
    "<img src='https://www.charleskeith.in/dw/image/v2/BCWJ_PRD/on/demandware.static/-/Sites-in-products/default/dw9e6e2bf5/images/hi-res/2021-L6-CK1-60280245-1-01-8.jpg?sw=756&sh=1008'>" +
    "<p>Black Stiletto - Rs.1500</p>" +
    "</div>" +
    "<div>" +
    "<img src='https://www.charleskeith.in/dw/image/v2/BCWJ_PRD/on/demandware.static/-/Sites-in-products/default/dwd035e191/images/hi-res/2025-L7-CK1-60051089-J5-7.jpg'>" +
    "<p>Black Patent - Rs.1700</p>" +
    "</div>";
}

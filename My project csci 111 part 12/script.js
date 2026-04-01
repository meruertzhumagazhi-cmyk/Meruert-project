
function calculateDiscount() {

let answers = document.querySelectorAll('input[type="radio"]:checked'); //find by queryAll

let totalScore = 0;

  for (let i = 0; i < answers.length; i++) {
    totalScore= totalScore+ Number(answers[i].value);
  } //for loop 

  let discount = 0; //function scope varibale

  if (totalScore === 3) {
    let message = "Maximum discount, shop now!"; //block variable 
    discount = 15;
  } else if (totalScore === 2) {
    let message = "Great discount, shop now!";
    discount = 10;
  } else {
    let message = "Good discount, shop now";
    discount = 5;
  }

  let userResult = {
    score: totalScore,
    discount: discount
  };   //objects
//by id //
  document.getElementById("result").innerHTML =
" Your discount is " + userResult.discount + "%";
}

// event listener 
document.getElementById("themeBtn").addEventListener("click", toggleTheme);
function toggleTheme() {
  document.body.classList.toggle("dark");
}


//Message//
document.getElementById("messageBtn").onclick = showMessage;

function showMessage() {

  let purchases = Number(document.getElementById("purchaseInput").value);

  let message = "";

  if (purchases > 5) {
    message = "Thank you! You are a loyal customer!";
  } else {
    message = "Thank you! Keep shopping with us!";
  }

  let old = document.getElementById("dailyMessage");
  if (old) {
    old.remove(); //remove
  }

  let msg = document.createElement("p");
  msg.id = "dailyMessage";
  msg.innerHTML = message;

  document.getElementById("messageBtn").after(msg);
}
//Recommendation//
document.getElementById("recommendBtn").onclick = function() {

  let budget = Number(document.getElementById("budgetInput").value);

  let products = [
    {name: "Nike Air Force", price: 65000, bestseller: true},
    {name: "Jacket", price: 24750, bestseller: false},
    {name: "Hoodie", price: 29700, bestseller: true},
    {name: "Adidas Samba", price: 32000, bestseller: true}
  ]; // array

let i = 0;
let output = "";
let count = 0; //  counter for the numbers of items found

while (i < products.length) {

  let product = products[i];

  if (!product.bestseller) {
    i++;
    continue;
  }

  if (product.price > budget) {
    i++;
    continue;
  }

  output= output + product.name + " - " + product.price + " ₸<br>";
  count++;

  if (count === 3) {
    break; // stop when you find 3 items
  }

  i++;
}
// remove old
  let old = document.getElementById("recommendResult");
  if (old) old.remove();

  // create new
  let div = document.createElement("div");
  div.id = "recommendResult";
  div.innerHTML = output;

  document.getElementById("recommendBtn").after(div);
};

//style tips//
function displayStyleTip() {
  const style = document.getElementById("styleSelect").value;
  let tip = "";

  switch (style) {
    case "casual":
      tip = "Pair your favorite jeans with a classic white tee and sneakers for an effortless everyday look.";
      break;
    case "streetwear":
      tip = "Oversized hoodies, cargo pants, and chunky sneakers — best things to feel comfort.";
      break;
    case "formal":
      tip = "A blazer with tailored trousers never fails. Add a watch or a bag to complete your outfit.";
      break;
    case "sporty":
      tip = " Go for joggers, a breathable tank top, and trainers — perfect for active days.";
      break;
    default:
      tip = "Choose a style above to get a personalized fashion tip!";
  }

  document.getElementById("styleTip").innerHTML = tip;
}

// event listener
document.getElementById("getTipBtn").addEventListener("click", displayStyleTip);

// by tag name//
document.getElementById("titlesBtn").onclick = function() {

  let headings = document.getElementsByTagName("h2");

  for (let i = 0; i < headings.length; i++) {
    headings[i].style.color = "red";
  }

};

//by class name//
const btn = document.querySelector(".changeBtn");
btn.addEventListener("click", function() {
  const items = document.getElementsByClassName("item");
  for (let i = 0; i < items.length; i++) {
    items[i].classList.add("highlight");

  }
});

//array example and global variable//
let discounts = ["15% off", "10% off", "5% off"];

let discountbtn = document.getElementById("showDiscountsBtn");

discountbtn.addEventListener("click", function() {
  let message = "Available discounts: " + discounts[0] + ", " + discounts[1] + ", " + discounts[2] ;
  
  document.getElementById("discountList").innerHTML = message;
});
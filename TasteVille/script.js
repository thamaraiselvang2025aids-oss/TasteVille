let foods = [
  {name:"Margherita Pizza", price:150, category:"veg", img:"https://images.unsplash.com/photo-1601924582975-7d82b7c3c9b4"},
  {name:"Pepperoni Pizza", price:190, category:"nonveg", img:"https://images.unsplash.com/photo-1548365328-8b849e6f7b0d"},
  {name:"Cheese Burst Pizza", price:180, category:"veg", img:"https://images.unsplash.com/photo-1594007654729-407eedc4be65"},
  {name:"Classic Veg Burger", price:110, category:"veg", img:"https://images.unsplash.com/photo-1550547660-d9450f859349"},
  {name:"Chicken Burger", price:140, category:"nonveg", img:"https://images.unsplash.com/photo-1606755962773-d324e7d4c8b6"},
  {name:"Double Cheese Burger", price:160, category:"nonveg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add"},
  {name:"Chicken Biryani", price:180, category:"nonveg", img:"https://images.unsplash.com/photo-1628294895950-9805252327bc"},
  {name:"Mutton Biryani", price:220, category:"nonveg", img:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d34"},
  {name:"Veg Fried Rice", price:120, category:"veg", img:"https://images.unsplash.com/photo-1604908177522-402fae6c6312"},
  {name:"French Fries", price:90, category:"veg", img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5"},
  {name:"Chicken Nuggets", price:130, category:"nonveg", img:"https://images.unsplash.com/photo-1606755962773-3c1f3e5b9e0c"},
  {name:"Veg Sandwich", price:100, category:"veg", img:"https://images.unsplash.com/photo-1550317138-10000687a72b"},
  {name:"Paneer Wrap", price:110, category:"veg", img:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092"},
  {name:"Chicken Shawarma", price:150, category:"nonveg", img:"https://images.unsplash.com/photo-1625944230945-1b7dd3b0b6f1"},
  {name:"Chocolate Cake", price:90, category:"dessert", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587"},
  {name:"Ice Cream Sundae", price:80, category:"dessert", img:"https://images.unsplash.com/photo-1505253216365-1dce1b43e2ef"},
  {name:"Donut", price:70, category:"dessert", img:"https://images.unsplash.com/photo-1551024601-bec78aea704b"},
  {name:"Brownie", price:95, category:"dessert", img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c"},
  {name:"Cold Coffee", price:60, category:"dessert", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735"},
  {name:"Fresh Lime Soda", price:50, category:"dessert", img:"https://images.unsplash.com/photo-1558642452-9d2a7deb7f62"}
];

let cart = [];
let total = 0;

const foodList = document.getElementById("foodList");
const cartItems = document.getElementById("cartItems");
const totalDisplay = document.getElementById("total");

function displayFoods(list) {
  foodList.innerHTML = "";
  list.forEach((food, index) => {
    const rating = (Math.random()*2+3).toFixed(1);
    const stars = "⭐".repeat(Math.round(rating));
    foodList.innerHTML += `
      <div class="food-card">
        <img src="${food.img}">
        <h3>${food.name}</h3>
        <p>₹${food.price}</p>
        <div class="rating">${stars} (${rating})</div>
        <small>${food.category}</small><br>
        <button onclick="addToCart(${index})">Add</button>
      </div>
    `;
  });
}
displayFoods(foods);

function addToCart(index) {
  const item = cart.find(i => i.name === foods[index].name);
  if(item) item.qty++;
  else cart.push({...foods[index], qty:1});
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  total = 0;
  cart.forEach((item, i) => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <li>
        ${item.name} × 
        <input type="number" value="${item.qty}" min="1" onchange="changeQty(${i},this.value)">
        = ₹${item.price * item.qty}
        <button onclick="removeItem(${i})">❌</button>
      </li>
    `;
  });
  totalDisplay.innerText = total;
}

function changeQty(i,val){
  cart[i].qty = Number(val);
  updateCart();
}

function removeItem(i){
  cart.splice(i,1);
  updateCart();
}

function checkout(){
  if(cart.length===0){
    alert("Cart empty!");
    return;
  }
  document.getElementById("paymentPopup").style.display="block";
}

function closePayment(){
  document.getElementById("paymentPopup").style.display="none";
}

function submitOrder(){
  let name = document.getElementById("name").value;
  let address = document.getElementById("address").value;
  if(!name || !address){
    alert("Fill delivery details!");
    return;
  }

  let receiptHTML = "";
  cart.forEach(item=>{
    receiptHTML += `<p>${item.name} x ${item.qty} = ₹${item.price*item.qty}</p>`;
  });
  receiptHTML += `<hr><h4>Total: ₹${total}</h4>`;
  document.getElementById("receiptContent").innerHTML = receiptHTML;
  document.getElementById("receiptPopup").style.display="block";
}

function closeReceipt(){
  document.getElementById("receiptPopup").style.display="none";
  cart=[];
  updateCart();
}

function downloadReceipt(){
  let text="TasteVille Receipt\n\n";
  cart.forEach(item=>{
    text+=`${item.name} x ${item.qty} = ₹${item.price*item.qty}\n`;
  });
  text+=`\nTotal: ₹${total}`;
  const blob=new Blob([text],{type:"text/plain"});
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="receipt.txt";
  link.click();
}

function toggleDark(){
  document.body.classList.toggle("dark");
}

function filterFood(){
  const search = document.getElementById("searchBox").value.toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const filtered = foods.filter(f =>
    f.name.toLowerCase().includes(search) &&
    (cat==="all" || f.category===cat)
  );
  displayFoods(filtered);
}

function addFood(){
  let name = document.getElementById("adminName").value;
  let price = document.getElementById("adminPrice").value;
  let category = document.getElementById("adminCategory").value;
  let img = document.getElementById("adminImage").value;

  if(!name||!price||!img){
    document.getElementById("adminMsg").innerText="Fill all fields!";
    return;
  }

  foods.push({name,price:Number(price),category,img});
  displayFoods(foods);
  document.getElementById("adminMsg").innerText="Food Added ✅";
}
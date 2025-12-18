// Инициализация
if(!localStorage.getItem('user')) localStorage.setItem('user', JSON.stringify({name:'',email:'',password:''}));
if(!localStorage.getItem('balance')) localStorage.setItem('balance',10000);
if(!localStorage.getItem('cards')) localStorage.setItem('cards',JSON.stringify([]));
if(!localStorage.getItem('history')) localStorage.setItem('history',JSON.stringify([]));

// Регистрация
function register(){
  const u={name:name.value,email:email.value,password:password.value};
  localStorage.setItem("user",JSON.stringify(u));
  alert("Аккаунт создан"); location="login.html";
}

// Вход
function login(){
  const u=JSON.parse(localStorage.getItem("user"));
  if(u.email===loginEmail.value && u.password===loginPassword.value){
    localStorage.setItem("auth","1"); location="dashboard.html";
  } else alert("Неверные данные");
}

// Выход
function logout(){ localStorage.removeItem("auth"); location="index.html"; }

// Баланс
function updateBalanceUI(){ balanceEl=document.getElementById("balance"); if(balanceEl) balanceEl.innerText=localStorage.getItem("balance")+" ₽"; }

// Карты
function addCard(){
  let cards=JSON.parse(localStorage.getItem("cards"));
  cards.push(cardName.value+" • "+cardNum.value.slice(-4));
  localStorage.setItem("cards",JSON.stringify(cards));
  addHistory("Добавлена карта: "+cardName.value);
  updateCardsUI();
}

function updateCardsUI(){
  let cards=JSON.parse(localStorage.getItem("cards"));
  let el=document.getElementById("cardsList");
  if(el) el.innerHTML=cards.map(c=>"<div class='bank-card'><div class='logo'>Crypto Bank</div><div class='chip'></div><div class='number'>**** **** **** "+c.split('•')[1].trim()+"</div><div class='holder'>"+JSON.parse(localStorage.getItem("user")).name.toUpperCase()+"</div></div>").join("");
}

// Переводы
function transfer(){
  let amount=parseInt(transferAmount.value);
  let balance=parseInt(localStorage.getItem("balance"));
  if(amount>0 && amount<=balance){
    balance-=amount;
    localStorage.setItem("balance",balance);
    addHistory("Перевод −"+amount+" ₽");
    updateBalanceUI(); alert("Перевод выполнен");
  } else alert("Неверная сумма");
}

// История
function addHistory(msg){
  let h=JSON.parse(localStorage.getItem("history"));
  h.push(msg); localStorage.setItem("history",JSON.stringify(h));
  updateHistoryUI();
}
function updateHistoryUI(){
  let h=JSON.parse(localStorage.getItem("history"));
  let el=document.getElementById("historyList");
  if(el) el.innerHTML=h.map(i=>"<li>"+i+"</li>").join("");
}

// Авто обновление при загрузке страниц
window.onload=function(){
  if(location.pathname.includes("dashboard")||location.pathname.includes("cards")||location.pathname.includes("transfer")||location.pathname.includes("history")){
    if(localStorage.getItem("auth")!=="1"){ location="login.html"; return; }
    let u=JSON.parse(localStorage.getItem("user"));
    if(document.getElementById("welcome")) document.getElementById("welcome").innerText="Здравствуйте, "+u.name;
    updateBalanceUI();
    updateCardsUI();
    updateHistoryUI();
  }
};
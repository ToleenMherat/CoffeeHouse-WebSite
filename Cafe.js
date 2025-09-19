let selected=[];
let send=document.querySelector(".send");
let button=document.querySelector(".Price");
let add=document.querySelectorAll(".add-btn");
let reset=document.querySelector(".reset");

add.forEach((btn)=>{
  btn.onclick=()=>{
let parent=btn.parentElement;
let item=parent.querySelector(".product").innerText;
let price=parseFloat(parent.querySelector(".price").innerText);
let qty=parseInt(parent.querySelector(".quantity").value);
if(qty>0){
  selected.push({item,price,qty});
parent.querySelector(".quantity").value = 0;

}
}});
button.onclick=function(){
  let total=selected.reduce((sum,curr)=>sum+(curr.price*curr.qty),0);
  alert(`The Total Price Is ${total} JD`);
};
reset.onclick=function(){
  selected=[];
  total=0;

}

send.onclick = () => {
  alert("Your order has been successfully sent!\nPlease contact us to confirm your order and provide your location.");
};

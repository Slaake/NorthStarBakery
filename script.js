"use strict";
const products = [{id:"breads",name:"Breads"},{id:"pastries",name:"Pastries"},{id:"cakes",name:"Cakes"}];
const storageKey = "northStarFavorites";
function loadFavorites() {
  try { const data=JSON.parse(localStorage.getItem(storageKey)||"[]"); return Array.isArray(data)?data.filter(id=>products.some(p=>p.id===id)):[]; }
  catch { return []; }
}
function saveFavorites(favorites) { try {localStorage.setItem(storageKey,JSON.stringify(favorites));} catch { /* Storage may be disabled. */ } }
function renderFavorites(favorites) {
  const list=document.getElementById("favorites-list"), summary=document.getElementById("favorites-summary");
  if (!list || !summary) return;
  list.replaceChildren();
  products.filter(product=>favorites.includes(product.id)).forEach(product=>{const li=document.createElement("li");li.textContent=product.name;list.append(li);});
  summary.textContent=favorites.length?`${favorites.length} favorite categor${favorites.length===1?"y":"ies"} saved for your next visit.`:"No favorites saved yet.";
  document.querySelectorAll(".favorite-button").forEach(button=>{const selected=favorites.includes(button.dataset.product);button.setAttribute("aria-pressed",String(selected));button.textContent=selected?"Remove from favorites":"Save to favorites";});
}
function initFavorites() {
  if (!document.getElementById("favorites-list")) return;
  let favorites=loadFavorites();renderFavorites(favorites);
  document.querySelectorAll(".favorite-button").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.product;
    favorites=favorites.includes(id)?favorites.filter(item=>item!==id):[...favorites,id];
    saveFavorites(favorites);renderFavorites(favorites);
  }));
}
const fieldRules = {
  "customer-name": value=>!value?"Enter your name.":value.length<2?"Name must be at least 2 characters.":"",
  "email": value=>!value?"Enter your email address.":!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?"Enter a valid email address.":"",
  "request-type": value=>!value?"Choose a request type.":"",
  "items": value=>!value?"Enter your request details.":""
};
function validateField(field) {
  const message=fieldRules[field.id](field.value.trim());
  document.getElementById(field.id+"-error").textContent=message;
  if(message)field.setAttribute("aria-invalid","true");else field.removeAttribute("aria-invalid");
  return !message;
}
function initForm() {
  const form=document.getElementById("contact-form");if(!form)return;
  const fields=Object.keys(fieldRules).map(id=>document.getElementById(id));
  fields.forEach(field=>field.addEventListener("input",()=>validateField(field)));
  fields.forEach(field=>field.addEventListener("change",()=>validateField(field)));
  form.addEventListener("submit",event=>{
    event.preventDefault();const valid=fields.map(validateField).every(Boolean);
    document.getElementById("form-status").textContent=valid?"Your information looks good. This demonstration form does not send requests yet.":"Please correct the highlighted fields.";
    if(!valid)fields.find(field=>field.getAttribute("aria-invalid")==="true").focus();
  });
}
document.addEventListener("DOMContentLoaded",()=>{initFavorites();initForm();});

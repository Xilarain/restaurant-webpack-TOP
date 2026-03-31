import './styles.css'
import { renderFlavortownHome } from "./home.js"
import { renderFoodMenu } from "./menu.js";
import { renderAboutSection } from "./about.js";

const homeBtn = document.getElementById("homeBtn");
const menuBtn = document.getElementById("menuBtn");
const aboutBtn = document.getElementById("aboutBtn");
const content = document.getElementById("content")

homeBtn.addEventListener("click", generateHome);
menuBtn.addEventListener("click", generateMenu);
aboutBtn.addEventListener("click", generateAbout);

function generateMenu(){
    content.innerHTML = ""
    renderFoodMenu();
}

function generateHome(){
    content.innerHTML = ""
    renderFlavortownHome();
}

function generateAbout(){
    content.innerHTML = ""
    renderAboutSection();
}



//initial render
renderFlavortownHome();
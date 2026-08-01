import Handlebars from "handlebars";
import  {products}  from "./data";
import productsList from "bundle-text:../templates/productsTemplate.hbs"

const productsContainer = document.querySelector("[data-products-container]");

Handlebars.registerHelper("inc", (value) => value + 1);

const createProductMarkup = Handlebars.compile(productsList);
const markupProducts = createProductMarkup(products);

productsContainer.innerHTML = markupProducts;


console.log(products);

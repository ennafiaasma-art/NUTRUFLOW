import {getRecipes} from "./api.js"
import {displayRecipes} from "./api.js"
// import {loader} from "./api.js";

async function init() {
  const recipes = await getRecipes();
  displayRecipes(recipes);
// loader();
}

init();
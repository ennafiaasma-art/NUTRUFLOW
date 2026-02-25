// import { createElement } from "react";

export async function getRecipes(){

    try{

        const recipes=await fetch('https://dummyjson.com/recipes');
        const data=await recipes.json()
          console.log(data.recipes);
      return data.recipes;

    }catch(error){
        console.error(error);
        
    }
 }
 export  function displayRecipes(recipes){
 const app=document.getElementById("app");
 const card=document.getElementById("card");
 app.innerHTML="";
  recipes.forEach( (recipe)=> {
    card.innerHTML+= `<div class="cards">
        <img src="${recipe.image}" />
        <h3>${recipe.name}</h3>        
      </div>
    `;
    app.appendChild(card)
 });
 }

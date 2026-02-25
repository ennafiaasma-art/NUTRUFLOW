// import { createElement } from "react";

export async function getRecipes(){

    try{

        const recipes=await fetch('https://dummyjson.com/recipes');
        const data=await recipes.json()
       
          console.log(data.recipes);
          

    }catch(error){
        console.error(error);
        
    }
      return data.recipes;
 }
 export  function displayRecipes(recipes){
 const app=document.getElementById("app");
 app.innerHTML="";
  recipes.forEach(recipe => {
    container.innerHTML += `
      <div class="card">
        <img src="${recipe.image}" />
        <h3>${recipe.name}</h3>
        <p>Temps: ${recipe.name} min</p>
      </div>
    `;
   
    
 });




 }
 displayRecipes()

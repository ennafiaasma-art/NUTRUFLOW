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
export function displayRecipes(recipes) {
  const card = document.getElementById("card");
  const app = document.getElementById("app");

  app.innerHTML = "";

  recipes.forEach((recipe) => {

    let color = "";

    if (recipe.caloriesPerServing < 400) {
      color = "green";
    } else if (recipe.caloriesPerServing >= 400 && recipe.caloriesPerServing < 800) {
      color = "orange";
    } else {
      color = "red";
    }

    card.innerHTML += `
      <div class="rec">
        <img src="${recipe.image}" />
        <h3>${recipe.name}</h3>   
        <h4 style="color:${color}">
          ${recipe.caloriesPerServing} kcal
        </h4>      
      </div>
    `;
    app.appendChild(card)
  });




  
}

// export function loader(){
// return`  <div class="spinner">
//       <!-- 16 dots -->
//       <span style="--i:1;"></span>
//       <span style="--i:2;"></span>
//       <span style="--i:3;"></span>
//       <span style="--i:4;"></span>
//       <span style="--i:5;"></span>
//       <span style="--i:6;"></span>
//       <span style="--i:7;"></span>
//       <span style="--i:8;"></span>
//       <span style="--i:9;"></span>
//       <span style="--i:10;"></span>
//       <span style="--i:11;"></span>
//       <span style="--i:12;"></span>
//       <span style="--i:13;"></span>
//       <span style="--i:14;"></span>
//       <span style="--i:15;"></span>
//       <span style="--i:16;"></span>
//     </div>
//    `

  
// }




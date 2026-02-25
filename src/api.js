export async function getRecipes(){

    try{

        const recipes=await fetch('https://dummyjson.com/recipes');
        const data=await recipes.json()
       
          console.log(data.recipes);

    }catch(error){
        console.error(error);
        
    }
    
 }
 export  function displayRecipes(recipes){
    return` <div  class="cardpr">


        <img src="${data.recipes.name+1}"alt="recete">
        <h1></h1>
        <p></p>
    </div>
`



 }

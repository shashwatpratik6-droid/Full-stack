const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";
async function getData(){
    try{    
        const res = await fetch(URL);
        console.log(res);
        const data = await res.json();
        console.log(data);
        renderUI(data);
    }
    catch(error){
        console.error("Error in fetching data:", error);
    }
}

getData();
let div = document.querySelector("#list")
function renderUI(data){
    console.log(data);
    const{ products } = data;
    console.log(products);
    for(let i = 0;i<products.length;i++){
        const item = document.querySelectorAll(".hello")[i];
        item.textContent = `Item ${i + 1}: ${products[i].title} - $${products[i].price}`;

        console.log(products[i].title, products[i].price);
    }
}

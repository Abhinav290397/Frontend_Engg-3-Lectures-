//fetch().
//To get dummy api urls -> https://dummyjson.com/docs/products

setTimeout(() => {
    fetch("https://dummyjson.com/products").then((response) => {
    return response.json();
}).then((data) => {
    console.log(data);
    document.getElementById("loader").style.display = "none";

    if(data.products.length > 0){
        data.products.forEach((ele,i) => {
            document.getElementById("Products").innerHTML += `
            <div class="product">
            <img src="${ele.thumbnail}"/>
            <h3> ${ele.title} $ ${ele.price}</h3>
            <h4>${ele.description}</h4>
            </div>
            `
        });
    }
}).catch((error) => {
    console.log(error);
 });
},3000);

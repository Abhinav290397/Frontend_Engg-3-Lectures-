async function getMenu(){
    const response = await fetch(" https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json");
    const menuData = await response.json();
    displayMenu(menuData);
    return menuData;
}
function displayMenu(menuData){
    const menuElement = document.getElementById("menu");
    menuElement.innerHTML = "<h2>MENU</h2>";

    menuData.forEach((ele) => {
        const itemElement = document.createElement("div");
        itemElement.innerText = `${ele.name} - ${ele.price}`;
        menuElement.appendChild(itemElement);
    });
}

function takeOrder(menuData){
    return new Promise((res,rej) => {
        setTimeout(() => {
            const burgers = getRandomBurgers(menuData);
            const order = {burgers};
            res(order);
        },2500);
    });
}
function getRandomBurgers(menuData){
    const randomBurgers = [];
    for(let i=0;i<3;i++){
        const randomIndex = Math.floor(Math.random()*menuData.length);
        const Burger = menuData[randomIndex];
        randomBurgers.push(Burger);
    }
    return randomBurgers;
}

function orderPrep(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            const orderStatus = {
                order_status:true,
                paid : false,
            }
            res(orderStatus);
        },1500);
    });
}

function payment(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            const paymentStatus = {
                order_status:true,
                paid : false,
            }
            res(paymentStatus);
        },1000);
    });
}

function thankyouFunc(){
    alert("Thanks for ordering with us!!!...");
}

async function placeOrder(){
   const menuData =  await getMenu();
   console.log(menuData);

    const order = await takeOrder(menuData);
    console.log("Order-", order);

    const Prep = await orderPrep();
    console.log("Preparing-",Prep);

    const Pay = await payment();
    console.log("do payment-",Pay);

    thankyouFunc();
}
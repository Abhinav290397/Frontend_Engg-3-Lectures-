/*function fetchDataThen(){
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false").then((response) => {
        return response.json();
    }).then((data) => {
        renderTable(data);
    });
}*/


async function fetchDataAsync(){
    const response = await fetch("https://mocki.io/v1/f42bc26c-4236-4dd1-911b-4827aa66d56a");
    const data = await response.json();  //if the above is now working then chk this->  https://mocki.io/v1/f42bc26c-4236-4dd1-911b-4827aa66d56a
    console.log(data);
    renderTable(data);
}
fetchDataAsync();
function renderTable(data){
    const TableBody = document.getElementById("tableBody");
    TableBody.innerHTML = ``;
    data.forEach((ele) => {
        const Row = document.createElement("tr");
        Row.innerHTML = `
        <td>${ele.id}</td>
        <td>${ele.symbol}</td>
        <td>${ele.name}</td>
        <td><img src="${ele.image}" style="width:30px;height:30px;"></td>
        <td>${ele.current_price}</td>
        <td>${ele.total_volume}</td>
        <td>${ele.market_cap}</td>
        <td>${ele.price_change_percentage_24h}</td>
        `
        TableBody.appendChild(Row);
    });
    
}

function searchData(){
    const Input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#tableBody tr");
    rows.forEach((item) => {
        const found = Array.from(item.children).some(cell => cell.textContent.toLowerCase().includes(Input));
    })
}
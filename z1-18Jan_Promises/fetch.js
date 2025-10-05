//fetch() -> fetch() is a inbuilt function in Js.
/*The fetch will take an url and returns a promise,the promise get resolved and-
-gives the response object,the response.json()(a method of response object)further gives the promise which then-
resolved to give data.
 */

fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then((response) => {
    return response.json();
}).then((data) => {
    console.log(data);
});
   
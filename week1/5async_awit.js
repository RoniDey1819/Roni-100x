
// function userAsyncFunc(){
//     var p =  new Promise(function(resolve){
//         //Do some async logic here
//         resolve("Hi there");
//     });
//     return p;
// }

// function main() {
//     // NO callbacks
//     userAsyncFunc().then( function(value){
//         console.log(value);
//     });
// }

// main();

function userAsyncFunc(){
    var p =  new Promise(function(resolve){
        setTimeout(function(){
            resolve("Hi there");
        }, 5000)
    });
    return p;
}

async function main() {
    // NO callbacks, No .then syntax
    
    var value = await userAsyncFunc();
    console.log("Hi There next");
    console.log(value);
    
}

main();
console.log("after main");
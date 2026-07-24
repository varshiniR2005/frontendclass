//promise
function fetchData(success) {
    return new Promise((resolve, reject) => {

        console.log("Fetching data...");

        setTimeout(() => {

            if (success) {
                resolve("✅ Data fetched successfully");
            } else {
                reject("❌ Failed to fetch data");
            }

        }, 2000);

    });
}

// Call the Promise
fetchData(false)
    .then((result) => {
        console.log(result);
        throw new error("something went wrong")
    })
    .catch((error) => {
        console.log("catch",error);
    })
    .finally(() => {
        console.log("Promise execution completed");
    });
//promise chaining
// function step1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Step 1 completed");
//         }, 1000);
//     });
// } function step2(previousResult) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(previousResult + " → Step 2 completed");
//         }, 1000);
//     });
// } function step3(previousResult) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(previousResult + " → Step 3 completed");
//         }, 1000);
//     });
// }
// step1()
//     .then((result) => {
//         return step2(result);
//     })
//     .then((result) => {
//         return step3(result);
//     })
//     .then((result) => {
//         console.log(result);
//     });


//callback Hell

// function boilWater(callback) {
//   setTimeout(() => {
//     console.log("Water boiled");
//     callback();
//   }, 5000);
// }

// function addTea(callback) {
//   console.log("Tea powder added");
//   callback();
// }
// function serveTea(){
//     console.log("tea is served");
    
// }

// boilWater(()=>{
//     addTea(()=>{
//         serveTea(()=>{

//         })
//     })
// })
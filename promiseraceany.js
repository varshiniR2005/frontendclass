// const p1 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Pizza");
//   }, 3000);
// });

// const p2 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Burger");
//   }, 1000);
// });

// const p3 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Coke");
//   }, 2000);
// });

// Promise.race([p1, p2, p3])
// .then((result) => {
//   console.log(result);
// });




// const p1 = new Promise((_, reject) => {
//   setTimeout(() => {
//     reject("Error 1");
//   }, 1000);
// });

// const p2 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Success");
//   }, 2000);
// });

// const p3 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Another Success");
//   }, 3000);
// });

// Promise.any([p1, p2, p3])
// .then(console.log)
// .catch(console.log);


function p1(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            reject("Error !");
        }, 1000);
    })
};
function p2(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("success");
        }, 2000);
    })
}
function p3(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Another success");
        }, 3000);
    })
}

Promise.any([p1(),p2(),p3()])
.then((result)=>{
    console.log(result);
    
})
.catch((error)=>{
    console.log("error");
    
})


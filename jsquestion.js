// function ispalindrome(str){
// let result=""
// for(let i=str.length-1;i>=0;i--){
//     result+=str[i]
// }return str===result
// }
// console.log(ispalindrome("madam"));

function max(arrq){
let lar=arrq[0]
for(let i=1;i<arrq.length;i++){
    if(arrq[i]>lar){
        lar=arrq[i]
    }
}
return lar;
}
console.log(max([2,3,4]));


// // 4. Remove duplicates.
// // Example: unique([1,2,2,3])----> [1,2,3]

// let arr=[1,2,2,3]
// let duplicate=arr.filter((num,i)=>{
//     return arr.indexOf(num)===i
// })
// console.log(duplicate);


// function d(arr){
// let result=[];
// for(let i of arr){
//     if(!result.includes(i)){
//         result.push(i);
//     }
// }return result
// }
// console.log(d([3,9,3]));


// // 5. Flatten array.
// // Example: flatten([1,[2,3]]) fi [1,2,3]

// function flatten(arr){
// return arr.flat(Infinity);
// }console.log(flatten([1,[2,[3,4]],5]));

// // 6. Count characters.
// // Example: count("aba") fi {a:2, b:1}

// function count(str){
// let rel={};
// for(let char of str){
//     if(rel[char]){
//         rel[char]++;
//     }else{
//         rel[char]=1;
//     }
// }return rel;
    
//     // return rel;
// }console.log(count("aba"));


// //second largest no
// function max(arr){

//     let secondlarge=arr.sort((a,b)=>b-a);
//     return secondlarge[1]
// }
// console.log(max([10,5,20]));

// // /merge array
// function merge(arr1,arr2){
//     return [...arr1, ...arr2].sort((a,b)=>a-b)
// }
// console.log(merge([1,3],[2,4]));

//reverse words
function reverseword(name){
return name.split(" ").reverse().join(" ")
}
console.log(reverseword("i am varshii"));


function fact(n){
let firt=1;
for (let i=2;i<=n;i++){
    firt*=i;
}return firt
}
console.log(fact(5));

let a=[1,2,3]
let ab=a.map((num)=>{
    return num=num*2;
})
console.log(ab);

let f=[1,2,3]
let l=f.filter((num)=>{
    return num>1
})
console.log(l);


let find=[1,2,3]
let i=find.reduce((acc,num)=>{
    return acc*num
})
console.log(i);

function keyvalupair(obj1){
   return Object.entries(obj1)
}
console.log(keyvalupair({a:1,b:1}));


function miising(ar){
let  n=ar.length+1;
let total=(n*(n+1))/2;
let actual=ar.reduce((acc,num)=>acc+num ,0)
return total-actual
}
console.log(miising([1,2,3,5]));


function rpeat(strg){
let count={}
for(let char of strg ){
    count[char]=(count[char]||0)+1;

}
for(let char of strg){
    if(count[char]===1){
        return char;
    }
}
return null
}
console.log(rpeat("aabbcdd"));



function isanagram(m,n){
if(m.length !==n.length) return false

let string1=m.split("").sort().join("");
let string2=n.split("").sort().join("");
return string1==string2
}
console.log(isanagram("listen","silent"));
//debounce
// function debounce(fn, delay) {

//     let timer;

//     return function() {

//         clearTimeout(timer);

//         timer = setTimeout(() => {
//             fn();
//         }, delay);
//     };
// }

// function search() {
//     console.log("Searching...");
// }

// const debouncedSearch = debounce(search, 1000);

// debouncedSearch();
// debouncedSearch();
// debouncedSearch();


function th(fn,delay){
let canrun=true;
return function(){
    if(!canrun)return

    fn();

    canrun=false

    setTimeout(() => {
        canrun=true
    }, dalay);
}
}
function greet(){
    console.log("hi");
    
}
const throttlefunc=th(greet,2000)



function sleep(ms){
return new Promise((resolve)=>{
    setTimeout(resolve,2000)
})
}
async function demo(){
    console.log("start");

    await sleep(3000);
 console.log("end");
     
}
demo()


function task(name,delay){
return new Promise((resolve)=>{
    setTimeout(() => {
        console.log(name);
        resolve();
        
    }, delay);
})
}
async function runtask(){
    await task("task1",1000)
        await task("task2",2000)

            await task("task3",1000)

}
runtask()

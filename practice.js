// // //double a value
// // let arr = [1, 2, 3, 4, 5, 6]
// // let result = arr.map((da) => {

// //     return da +da

// // })
// // console.log(result);


// // //uppercase
// // let arr1 = ["luffy", "sanju", "varshini"]
// // let upper = arr1.map((da, i) => {
// //     return da.toUpperCase()
// // })
// // console.log(upper);


// // //add "mr."
// // let ay = ["luffy", "sanju", "varshini"]
// // let add = ay.map((da) => {
// //     return "mr." + da
// // })
// // console.log(add);


// // //find length
// // let length = ay.map((a) => {
// //     return a.length + " " + a
// // })
// // console.log(length);


// // //convert into fahrenheit
// // let celsius = [0, 10, 20]
// // let fahrenheit = celsius.map((temp) => {
// //     return (temp * 9 / 5) + 32
// // })
// // console.log(fahrenheit);


// // //extract only name property
// // const users = [{
// //     name: "luffy", age: 22
// // },
// // {
// //     name: "varshini", age: 21
// // },
// // {
// //     name: "suganya",
// //     age: 22
// // },
// // {
// //     name: "jeeva",
// //     age: 16
// // }]
// // let rlt = users.map((user) => {
// //     return user.name
// // })
// // console.log(rlt);


// // //sqr values
// // let n = [2, 4, 8, 5]
// // let sqr = n.map((double) => {
// //     return double * double
// // })
// // console.log(sqr);


// // //lowercase
// // let array = ["VARSHINI", "ARUNA", "ABI"]
// // let lower = array.map((low) => {
// //     return low.toLowerCase()
// // })
// // console.log(lower);


// // //GST
// // let price = [100, 1000, 2000,]
// // let product = price.map((proprice) => {
// //     return proprice + (proprice * 10 / 100)
// // })
// // console.log(product);


// // //date strings
// // let dates = ["2026-06-08", "2026-12-25"]
// // let read = dates.map((date) => {
// //     return new Date(date).toDateString()
// // })
// // console.log(read);


// // //even no
// // let num = [2, 3, 4, 5, 6, 7]
// // let even = num.filter((number) => {
// //     return number % 2 == 0
// // })
// // console.log(even);


// // //odd no
// // let odd = num.filter((Odd) => {
// //     return Odd % 2 != 0
// // })
// // console.log(odd);


// // //greater than 100
// // let no = [201, 501, 100, 99, 72, 293, 238]
// // let large = no.filter((numb) => {
// //     return numb > 100
// // })
// // console.log(large);


// // //age greater than 18
// // let age = users.filter((user) => {
// //     return user.age > 18
// // })
// // console.log(age);


// // //active users
// // const user1 = [{
// //     name: "varshu",
// //     active: true
// // },
// // {
// //     name: "nive",
// //     active: true
// // },
// // {
// //     name: "roshni",
// //     active: false
// // }]
// // let a = user1.filter((us) => {
// //     return us.active
// // })
// // console.log(a);


// // //falsy values
// // let arr2 = ["JS", "", 0, "React", null, "Node"];
// // let falsy = arr2.filter((value) => {
// //     return value
// // })
// // console.log(falsy);


// // //less than 1000
// // const products = [
// //     { name: "Mouse", price: 500 },
// //     { name: "Keyboard", price: 1200 },
// //     { name: "Headphones", price: 800 },
// //     { name: "Monitor", price: 15000 }
// // ];
// // let amount = products.filter((cost) => {
// //     return cost.price < 1000
// // })
// // console.log(amount);



// // //length>5
// // let names = ["nivetha", "aruna", "varshini", "jeeva"]
// // let len = names.filter((val) => {
// //     return val.length > 5
// // })
// // console.log(len);


// // //find employees belonging to it dept
// // const employee = [{
// //     name: "abi",
// //     dept: "IT"
// // }, {
// //     name: "kavya",
// //     dept: "HR"
// // },
// // {
// //     name: "viji",
// //     dept: "finance"
// // }]
// // let emp = employee.filter((department) => {
// //     return department.dept === "IT"
// // })
// // console.log(emp);


// // //duplicate values
// // let list = [1, 1, 2, 3, 4, 5, 5, 6, 6]
// // let duplicate = list.filter((fake, i) => {
// //     return list.indexOf(fake) === i
// // })
// // console.log(duplicate);



// // //find user by id
// // let user=[{
// //   id:1, 
// //   name:"varshini"
// // },
// // {
// //     id:2, 
// //     name:"luffy"
// // }]
// // let userbyid=user.find((u)=>{
// //     return u.id === 2
// // })
// // console.log(userbyid);


// // //find first even no
// // let evenno=[1,2,3,4,4,5,5]
// // let eve=evenno.find((first)=>{
// //     return first%2==0
// // })
// // console.log(eve);

// // //find the first product with price greater than 5000
// // let product=[{
// //     name:"chocolate",
// //     price:2000
// // },
// // {
// //     name:"rice",
// //     price: 5500
// // }]
// // let cost=product.find((p)=>{
// //     return p.price>5000
// // })
// // console.log(cost);

// // //student mark
// // let smark=[{
// //     name:"varshini",
// //     mark:95
// // },
// // {
// //     name:"madhi",
// //     mark:90
// // }]
// // let student=smark.find((m)=>{
// //     return m.mark>90
// // })
// // console.log(student);


// // //starts with a
// // let first=["varshini","aruna","mukesh"]
// // let letter=first.find((f)=>{
// //     return f.startsWith("a")
// // })
// // console.log(letter);


// // //find the inactive user
// // let users=[{
// //     name:"jeeva",
// //     status:"active"
// // },
// // {
// //     name:"sugan",
// //     status:"active"
// // },
// // {
// //     name:"nive",
// //     status:"inactive"
// // }]
// // let inactiveuser=users.find((i)=>{
// //     return i.status==="inactive"
// // })
// // console.log(inactiveuser);


// // //find book name by title
// // let bookname=[{
// //     name:"Harry Potter",
// //     author:"j.k.rowling"
// // },
// // {
// //     name:"The Hobbit",
// //     author:"J.R.R. Tolkien"
// // }]
// // let book=bookname.find((b)=>{
// //     return b.name==="Harry Potter"
// // })
// // console.log(book);


// // //negative no
// // let no=[1,-2,-3,3,34]
// // let negative=no.find((n)=>{
// //     return n<0
// // })
// // console.log(negative);


// // //find by email
// // let emp=[{
// //     name:"suganya",
// //     email:"sugan@gmail.com"
// // },
// // {
// //     name:"nivetha",
// //     email:"nivetha@gmail.com"
// // }]
// // let mail=emp.find((e)=>{
// //     return e.email==="nivetha@gmail.com"
// // })
// // console.log(mail);

// // //first order
// // let orders=[{
// //     product:"product",
// //     status:"delivered"
// // },
// // {
// //     product:"product",
// //     status:"pending"
// // }]
// // let order=orders.find(o=>o.status==="pending")
// // console.log(order);



// // //reduce

// // //sum of all no
// // let numbers=[1,2,3,4,5]
// // let sum=numbers.reduce((acc,num)=>acc+num,0)
// // console.log(sum);


// // //product of all no
// // let pdt=[2,3,4,4,5]
// // let pro=pdt.reduce((acc,num)=>acc*num,1)
// // console.log(pro);


// // //find the max value
// // let max=[2,4,5,3]
// // let result=max.reduce((acc,num)=>{
// //     return acc>num?acc:num
// // })
// // console.log(result);


// // //find the min value
// // let min=[2,6,4,3]
// // let answer=min.reduce((acc,num)=>{
// //     return acc<num?acc:num
// // })
// // console.log(answer);


// // //count the total elements
// // let count=[2,3,4,4,5]
// // let total=count.reduce((acc,num)=>acc+1,0)
// // console.log(total);



// const str="hello";
// const r=str.split("").reduce((acc,char)=>{
//     acc[char]=(acc[char]||0)+1
//     return acc
// },{})
// console.log(r);

// const arr=[2,3,3,4,5,6]
// const re=arr.reduce((acc,n)=>{
//     acc[n]=(acc[n]||0)+1
//     return acc
// },{})
// console.log(re);

// const cart = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 1000 },
//     { name: "Keyboard", price: 2000 }
// ];
// const l=cart.reduce((total,p)=>{
//     return total+p.price;
// },0)
// console.log(l);

// const users = [
//   { name: "John", dept: "IT" },
//   { name: "Alice", dept: "HR" },
//   { name: "Bob", dept: "IT" },
//   { name: "David", dept: "HR" }
// ];
// const us=users.reduce((acc,u)=>{
//     if(!acc[u.dept]){
//         acc[u.dept]=[]
//     }
//     acc[u.dept].push(u)
//     return acc
// },{})
// console.log(us);


// const nums = [10, 20, 30, 40];

// const t=nums.reduce((acc,no)=>acc+no,0)
// const avg=t/nums.length
// console.log(avg);

// const fs = [[1, 2], [3, 4], [5, 6]];
// const flat=fs.reduce((acc,noo)=>{
//     return acc.concat(noo)
// })
// console.log(flat);


// const us1 = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Alice" }
// ];

// const ss=us1.reduce((acc,m)=>{
//     acc[m.id]=m;
//     return acc
// })
// console.log(ss);


const arr = [10, 20, 20]
const findavg = arr.reduce((acc, n) => {
    return acc = acc + n
})
let avg = findavg / arr.length
console.log(avg);

const users = [
    { name: "varshini", dpt: "IT" },
    { name: "sharmila", dpt: "finance" },
    { name: "varshu", dpt: "IT" },
    { name: "narmu", dpt: "finance" }
]
let group = users.reduce((acc, dt) => {
    (acc[dt.dpt] = acc[dt.dpt] || []).push(dt)
    return acc;
}, {})
console.log(group);




let a = [1, [2, 3], [4, 5, 6]];
let r = a.reduce((acc, n) => {
    return acc.concat(n)
}, [])
console.log(r);

//flatten using recursive
function flatten(arr) {
    const flat = arr.reduce((acc, f) => {
        if (Array.isArray(f)) {
            return acc.concat(flatten(f))
        }
        return acc.concat(f)
    }, [])
}
console.log(flatten([1, [2, 3], [4, [5, 6]]]));



let arr = ["a", "b", "c"];
const arrtoobj = arr.reduce((acc, no, i) => {
    acc[i] = no;
    return acc;
}, {})
console.log(arrtoobj);


const arr = ["apple", "orange", "banana"]
const log = arr.reduce((acc, s) => {
    return acc.length < s.length ? s : acc;

})
console.log(log);




const arr = [
    { name: "varshu", salary: 8000 },
    { name: "jeeva", salary: 1000 },
    { name: "abi", salary: 1000 }
]
const total = arr.reduce((acc, n) => {
    return acc + n.salary
}, 0)
console.log(total);


const arr = [1, 2, 3, 4, 5, 6]
const evenodd = arr.reduce((acc, n) => {
    if (n % 2 == 0) {
        acc.even.push(n)
    } else {
        acc.odd.push(n)
    }
    return acc
}, { even: [], odd: [] })
console.log(evenodd);



const arr = [
    { name: "varshini", active: true },
    { name: "sharmila", active: true },
    { name: "narmadha", inactive: false }
]
const user = arr.reduce((acc, c) => {
    if (c.active) {
        acc.active++
    }
    else {
        acc.inactive++
    }
    return acc
}, { active: 0, inactive: 0 })
console.log(user);


const arr = "apple banana orange banana apple"
const count = arr.split(" ").reduce((acc, c) => {
    acc[c] = (acc[c] || 0) + 1
    return acc
}, {})
console.log(count);




const arr = [10, 5, 20, 9, 15]
const secondlarge = arr.reduce((acc, n) => {
    if (n > acc.largest) {
        acc.thirdlargest = acc.secondlargest
        acc.secondlargest = acc.largest;
        acc.largest = n
    } else if (n > acc.secondlargest && n !== acc.largest) {
        acc.thirdlargest = acc.secondlargest;
        acc.secondlargest = n;
    } else if (n > acc.thirdlargest && n !== acc.secondlargest && n !== acc.largest) {
        acc.thirdlargest = n;
    }
    return acc;
}, { largest: -Infinity, secondlargest: -Infinity, thirdlargest: -Infinity })
console.log(secondlarge.thirdlargest);


const products = [
    { name: "iPhone", category: "Mobile" },
    { name: "Samsung", category: "Mobile" },
    { name: "Dell", category: "Laptop" },
    { name: "HP", category: "Laptop" },
    { name: "Nike Shoes", category: "Footwear" }
];

const group = products.reduce((acc, p) => {
    (acc[p.category] = acc[p.catogory] || []).push(p)
    return acc
}, {})
console.log(group);



const arr = [1, 2, 3, 3, 4, 4]
const a = arr.filter((n, i) => {
    return arr.indexOf(n) !== i;
})
console.log(a);

const arr = [1, 2, 3, 3, 4, 4]
const a = arr.filter((n) => {
    return arr.indexOf(n) == arr.lastIndexOf(n);
})
console.log(a);



const arr = [1, 2, 4]
const n = 4
const actualsum = n * (n + 1) / 2

const missingvalue = arr.reduce((acc, no) => {
    return acc + no;
})
const value = actualsum - missingvalue;
console.log(value);



const arr1 = [1, 2, 3, 4, 5]
const arr2 = [2, 3, 6, 7]
const intersectin = arr1.filter((n) => {
    return arr2.includes(n)
})
console.log(intersectin);




const arr1 = [1, 2, 3, 4, 5]
const arr2 = [2, 3, 6, 7]
const combine = arr1.concat(arr2)
const result = combine.filter((n, i) => {
    return combine.indexOf(n) == i
})
console.log(result);



const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];

const result = arr1.filter((n, i) => {
    return arr2.includes(n)
})
console.log();




const str = "javascript";

const result = str.toLowerCase().split("").reduce((acc, s) => {
    const vowels = ("aeiou")
    if (vowels.includes(s)) {
        acc++
    }
    return acc;
}, 0)
console.log(result);




const str = "javascript";

const result = str.toLowerCase().split("").filter((s) => {
    const vowels = ("aeiou")
    if (vowels.includes(s)) {
        return s;
    }

})
console.log(result);




const str = "hello"
const count = str.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1
    return acc
}, {})
let maxChar = ""
let maxCount = 0
for (let char in count) {
    if (count[char] > maxCount) {
        maxCount = count[char]
        maxChar = char;
    }
}
console.log(maxChar);



const arr = [1, 2, 2, 2, 3, 4, 5, 6]
const count = arr.reduce((acc, n) => {
    acc[n] = (acc[n] || 0) + 1
    return acc
}, {})
let maxarr = []
let maxCount = 0
for (let d in count) {
    if (count[d] > maxCount) {
        maxCount = count[d]
        maxarr = d
    }
}
console.log(maxarr);




const students = [
    { name: "varshini", grade: "A" },
    { name: "aruna", grade: "A" },
    { name: "nivetha", grade: "B" },
    { name: "jeeva", grade: "C" },
    { name: "sugan", grade: "B" }
]
const group = students.reduce((acc, g) => {
    (acc[g.grade] = (acc[g.grade] || [])).push(g);
    return acc
}, {})
console.log(group);




const cart = [
    { item: "Laptop", price: 50000, quantity: 1 },
    { item: "Mouse", price: 1000, quantity: 2 },
    { item: "Keyboard", price: 2000, quantity: 1 }
];
let tax = 0.18;
const subtotal = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity
}, 0)
let total = subtotal + (subtotal * tax)

console.log("total befor tax : " + subtotal);
console.log("total with after tax : " + total);





const arr = [
    { name: "suganya", id: 1 },
    { name: "jeeva", id: 2 },
    { name: "jagan", id: 3 }
]
const result = arr.reduce((acc, a) => {
    acc[a.id] = a
    return acc
}, {})
console.log(result);



const employes = [
    { name: "varshini", salary: 20000 },
    { name: "jaga", salary: 30000 },
    { name: "suga", salary: 40000 }
]
const totalsalary = employes.reduce((acc, n) => {
    return acc + n.salary;
}, 0)
let avgsalary = totalsalary / employes.length;
const aboveavg = employes.filter((s) => {
    return s.salary > avgsalary
})
console.log(aboveavg);




const arr = [10, 50, 30, 70, 90, 20, 80];
const top = arr.reduce((acc, n) => {
    acc.push(n)
    acc.sort((a, b) => b - a)
    if (acc.length > 3) {
        acc.pop();
    }
    return acc
}, [])
console.log(top);




const arr = ["apple", "madam", "level", "hello"]
const palindrome = arr.reduce((acc, word) => {
    if (word === word.split("").reverse().join("")) {
        acc.push(word);
    }
    return acc;
}, [])
console.log(palindrome);

// object literals

let user = {
    name: 'deepali',
    age: 20,
    email: 'deepaggarwall@gamil.com',
    location: 'delhi',
    blogs: ['why mac & chesse rules', '10 things to make with marmite'],
    login: function(){
        // console.log('the user logged in');
    },
    logout: function(){
        // console.log('the user logged out');
    },
    logBlogs: function(){
        // console.log(this.blogs);
        // console.log('this user has written the following blogs: ');
        this.blogs.forEach(blog => {
            console.log(blog)
        })
    }
};

// user.logBlogs();

// console.log(user);
// user.login();
// user.logout();

//"this" keyword in the global context is known as the window object
//console.log(this);

//when we use an arrow function the value of "this" does not change from the value at the point in the code the arrow function is invoked

// Math Object

console.log(Math);
console.log(Math.PI);
console.log(Math.E);

const area = 7.2;

console.log(Math.round(area));
console.log(Math.floor(area));
console.log(Math.ceil(area));
console.log(Math.trunc(area));


// //random number

const random = Math.random();
console.log(random);
console.log(Math.round(random * 100));


// Primitive types are stored on the stack and reference types are stored on the heap 
// When we store object in heap it adds a pointer to that object in the stack 
// When we make a copy of the reference type we only make a copy of the pointer stored on the stack and no copy of the object or anything stored in the heap is created and if we update the object stored in the heap then both the pointers will be pointing ot that updated object unlike the behaviour in primitive types where even on updatng the variable to a new variable the value stored is same as the preious one 
 
//primitive values

let scoreOne = 50;
let scoreTwo = scoreOne;
console.log(`scoreOne : ${scoreOne}`, `scoreTwo: ${scoreTwo}`);

scoreOne = 100;
console.log(`scoreOne : ${scoreOne}`, `scoreTwo: ${scoreTwo}`);

//reference values

const userOne = {name : 'vayu' , age : 30};
const userTwo = userOne;

console.log(userOne , userTwo);
userOne.age = 40;
console.log(userOne, userTwo);


// map filter reduce are Higher Order Functions
// Map is used to transform the array 

const arr = [5,1,3,2,6];

// function double(x){
//     return x*2;
// }
// function triple(x){
//     return x*3;
// }
// function binary(x){
//     return x.toString(2);
// }
// const output = arr.map((x) => x.toString(2));
// console.log(output);

//filter odd values

function isOdd(x){
    return x % 2;
}
// const output = arr.filter(isOdd);
// console.log(output);

//sum or max

function findSum(arr){
    let sum = 0;
    for(let i = 0 ; i< arr.length ; i++){
        sum = sum + arr[i];
    }
    return sum;
}

// console.log(findSum(arr));

const output = arr.reduce (function(acc, curr) {
    acc = acc + curr;
    return acc;
})
// console.log(output);

function findMax(arr){
    let max = 0;
    for(let i = 0 ; i< arr.length ; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}
console.log(findMax(arr));

const out = arr.reduce(function(max, curr){
    if(curr > max){
        max = curr;
    }
    return max;
}, 0)
// console.log(out);

const users = [
    { firstName: "akshay", lastName: "saini", age: 26 },
    { firstName: "DONALD", lastName: "trump", age: 75 },
    { firstName: "elon", lastName: "musk", age: 50 },
    { firstName: "deepika", lastName: "padukone", age: 26 },
];

// const outpt = users.map((x) => x.firstName + " " + x.lastName + " age is " + x.age);

// console.log(outpt);

// const newoutput = users.reduce(function(acc, curr) {
//     if(acc[curr.age] ){
//         acc[curr.age] = ++acc[curr.age];
//     }else {
//         acc[curr.age] = 1
//     }
//     return acc;
// } , {})

// console.log(newoutput);

const outputis = users.reduce(function(acc, curr){
    if(curr.age < 30){
        acc.push(curr.firstName);
    }
    return acc;
}, [])
// console.log(outputis);

//hoisting
//Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their scope during the compilation phase, before the code is executed.
//Function declarations → stored completely
// Variables declared with var → initialized with undefined
// Variables declared with let and const → hoisted but not initialized
//Function expressions & arrow functions → behave like variables

getName();
// console.log(x);
var x = 7;
function getName(){
    console.log("Namaste Javascript");
}

//how function work in js 

var x = 1;
a();
b();
console.log(x);
function a(){
    var x= 10;
    console.log(x);
}
function b(){
    var x = 100;
    console.log(x);
    
}
    
//****************objects*****************


const myObj = {
    a: 'deepali',
    b: 1,
    c: false,
};

//give the value and keys by loops

Object.keys(myObj).forEach((i) => {
    console.log(i);
})

//give the value of name parameters

let value = Object.values(myObj);
console.log(value);

//make a line an array

let entries = Object.entries(myObj);
console.log(entries);

//***************CALLBACKS********************


const posts = [
    {title : 'Post One' , body: 'This is post one'},
    {title : 'Post two' , body: 'This is post two'},
]

function getPosts(){
    setTimeout(() => {
         let output = '';
         posts.forEach((post, index) => {
            output += `<li>${post.title}</li>`;
         });
         document.body.innerHTML = output;
    }, 1000);
}
// function createPost(post, callback){
//     setTimeout(() => {
//         posts.push(post);
//         callback();
//     }, 2000);
// }


// createPost({title : 'Post Three' , body: 'This is post three'}, getPosts);

// ****************PROMISES******************

function createPost(post){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            posts.push(post);

            const error = false;
            if(!error){
                resolve();
            }else{
                reject('Error : Something went wrong');
            }
        },2000);
    })
}
// createPost({ title: 'Post Three' , body : 'This is post three'})
//     .then(getPosts)
//     .catch(err => console.log(err));

// promise.all
const promise1 = Promise.resolve('Hello World');
const promise2 = 10;
const promise3 = new Promise((resolve , reject) => 
    setTimeout(resolve , 2000 , 'Goodbye')
);

const Promise4 = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json()
);

// Promise.all([promise1, promise2, promise3, Promise4]).then(values => console.log(values));


// ****************ASYNC/AWAIT**************

async function init(){
    await createPost({title : 'Post three' , body: 'This is post three'});

    getPosts();
}

// init();

// with fetch

async function fetchUsers(){
    const res = await fetch 
    ('https://jsonplaceholder.typicode.com/users');

    const data = await res.json();

    console.log(data);
}
// fetchUsers();

document.getElementById('getText').addEventListener('click', getText);
document.getElementById('getUsers').addEventListener('click', getUsers);
document.getElementById('getPosts').addEventListener('click', getPosts);
document.getElementById('addPosts').addEventListener('submit', addPosts);

function getText(){
// //     fetch('sample.txt').then(function(res){
// //         // console.log(res.text());
// //         return res.text();
// //     })
// //     .then(function(data){
// //         console.log(data);
// //     })

    fetch('sample.txt')
    .then((res) => res.text())
    .then((data) => {
        document.getElementById('output').innerHTML = data;
    })
    .catch((err) => console.log(err))
}

function getUsers(){
    fetch('users.json')
    .then((res) => res.json())
    .then((data) => {
        let output = '<h2>Users</h2>';
        data.forEach(function(user){
            output += `
                <ul>
                    <li>ID: ${user.id}</li>
                    <li>Name: ${user.name}</li>
                    <li>email: ${user.email}</li>
                </ul>
            `;
        });
        document.getElementById('output').innerHTML = output;
    })
}
function getPosts(){
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res) => res.json())
    .then((data) => {
        let output = '<h2>Posts</h2>';
        data.forEach(function(post){
            output += `
                <div>
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>    
            `;
        });
        document.getElementById('output').innerHTML = output;
    })
}

function addPosts(e){
    e.preventDefault();

    let title = document.getElementById('title').value;
    let body = document.getElementById('body').value;

    fetch('https://jsonplaceholder.typicode.com/posts',{
        method: 'POST',
        headers: {
            'Accept' : 'application/json, tect/plain, */*',
            'Content-type': 'application/json'
        },
        body:JSON.stringify({title: title, body:body})
    }) 
    .then((res) => res.json())
    .then((data) => console.log(data))
}

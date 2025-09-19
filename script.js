var a=5;
let b="hello";  //we can give any data for let datatype
const c=15;     // it is constant

console.log(a, b, c);
let age=15;
if(age>=18){
    console.log("Adult");
}else{
    console.log("Minor");
}

for(let i=0;i<5;i++){
    console.log(i);
}

while(age<20){
    console.log("still young");
    age++;
}
//forEach loop
nums=[1,2,3,4,5];
nums.forEach(num=>console.log(num));

console.log(nums.map(num=>num*2));
console.log(nums.filter(num=>num%2==0))
console.log(nums.reduce((acc,num)=>acc+num,0))
//Exception handling
try{
    throw new Error("An error occured");
}
catch(e){
    console.error(e.message);
}
finally{
    console.log("execution completed");
}
//Function calling
function greet(name){
    console.log('Hello, ${name}!');
}
greet("alice");

let person='Hello {name}',welcome;
console.log('${person},welcome to the platform!');
//Arrow function
const add=(x,y)=>x+y;
console.log(add(3,4));
/* DOM IS A TREE LIKE STRUCTURE WHICH EXPLAINS HTML CODE*/
//schedulers
setTimeout(function(){
    console.log("This runs after 3 seconds");
},3000);
setInterval(function(){
    console.log("This runs every 2 seconds");
},2000);

//call by function
function dohomwork(subject,callback){  
    console.log("Starting my ${subject} homework");
    callback();
}
dohomwork("math",function(){   //callback function,passing function as argument
    console.log("Finished my homework");
});
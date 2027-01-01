// object--------------------------------------------------------------------------------------------------
const ob={
    name:"tanmay",
    age:"22"
}

console.log(ob); //{ name: 'tanmay', age: '22' }
console.log(ob.name); //tanmay


//class & object------------------------------------------------------------------------------------------
class User{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }

    greet(){
        console.log(this.name+"'s age is "+this.age);
    }
}

const user1= new User("ajay",34);
console.log(user1);  //User { name: 'ajay', age: 34 }
user1.greet(); //ajay's age is 34


//array---------------------------------------------------------------------------------------------------
const nums=[1,2,3,4];

console.log(nums[0]); //1

nums.push(5);
console.log("array is = "+nums); //array is = 1,2,3,4,5

const idx= nums.findIndex((item)=>{
    return item===3;
})
console.log(idx);  //2

const editedNums= nums.map((item)=> item+"!!");
console.log("edited nums = "+editedNums);  //edited nums = 1!!,2!!,3!!,4!!,5!!


//destructuring of arrays-----------------------------------------------------------------------------------

// const userName=["max","cena"];
// const firstName=userName[0];
// const lastName=userName[1];

const [firstName,lastName]=["max","cena"];

console.log(firstName); //max

//destructuring of objects----------------------------------------------------------------------------------

// const userrr={
//     name:"Ron",
//     age:34
// }

// const newName=userrr.name;
// const newAge=userrr.age;
// console.log(newName);

const {name:newName, age}={
    name:"Ron",
    age:34
}

console.log(newName);
console.log(age);


//spread operator for arrays---------------------------------------------------------------------------------

const array1=["Ron","Harry"];
const array2=["draco"];

const newArray=[array1,array2];  //make nested array
console.log(newArray);   //[ [ 'Ron', 'Harry' ], [ 'draco' ] ]

const newArr=[...array1,...array2];  //spread operator spreads the content of array
console.log(newArr); //[ 'Ron', 'Harry', 'draco' ]


//spread operator for arrays---------------------------------------------------------------------------------

const object1={
    firstName:"Draco",
    age:12
}

const newOb={
    lastName:"malfoy",
    ...object1
}

console.log(newOb); //{ lastName: 'malfoy', firstName: 'Draco', age: 12 }

//for loop----------------------------------------------------------------------------------------------------

const hobbies=['sports','movies','coding'];

for(let hobby of hobbies){
    console.log(hobby); //sports
                        //movies
                        //coding
}

//using function as a value (setTimeOut)-----------------------------------------------------------------------

const func1=()=>{
    console.log("func1 executed!!!");
}

const func2=()=>{
    console.log("func2 executed!!!");
}

setTimeout(func1,2000);
setTimeout(func2,4000);

setTimeout(()=>{
    console.log("more...waiting time");
},5000);


//Defining Functions Inside Of Functions------------------------------------------------------------------------
function init(){
    function greet(){
        console.log("greeting!!!");
    }
    greet();
}
//greet(); this will not work here , because its defind inside init func
init();


//reference vs primitive values----------------------------------------------------------------------------------

//array is specialised type of objects in JS,java,Python,ruby,c#
//so basically objects can be edited and that edit will change the current existing object/array , 
//because for objects the memory address is stored in the variable ,, the underlying value can be edited 
//without changing that address , the value can therefore be edited without reassigning the variable 
//Your code => const hobbies["sports","cooking"]         In memory => 1034 ["sports","cooking"]  

//Reference values = Object, Array, Function, Date, Map, Set 
//Primitive = number, string, boolean, undefined, null, symbol, bigint

//so if we change primitive type then new primitive value will be made like if we change string then new string 
//will be created instead of changing existing string.
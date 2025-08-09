// 1-misol

// ----------------------------- function declaration ------------------------------------------

export function showAge(age){
    console.log(`Sizning yoshingiz: ${age}`);

}


// ----------------------------- function expressionda -----------------------------------------

export const showAge2=function(age){
    console.log(`Sizning yoshingiz: ${age}`);
}


// ----------------------------- arrow functionda ----------------------------------------------

export const showAge3=(age)=>{
    console.log(`Sizning yoshingiz: ${age}`);
}


// 2-misol

// ----------------------------- function declaration ------------------------------------------
export function addNumbers(a,b){
    console.log(a+b);
}

// ----------------------------- function expressionda -----------------------------------------
export const addNumbers2 = function (a, b) {
  console.log(a + b);
};

// ----------------------------- arrow functionda ----------------------------------------------
export const addNumbers3 = (a, b) => {
  console.log(a + b);
}

// 3-misol

// ----------------------------- function declaration ------------------------------------------
export function greet(name) {
  console.log(`Salom, ${name}`);
}


// ----------------------------- function expressionda -----------------------------------------
export const greet2 = function (name) {
  console.log(`Salom, ${name}`);
}



// ----------------------------- arrow functionda ----------------------------------------------
export const greet3 = (name) => {
  console.log(`Salom, ${name}`);
};


// 4-misol

// ----------------------------- function declaration ------------------------------------------
export function fullName(firstName, lastName){
    console.log(`${firstName} ${lastName}`)
}



// ----------------------------- function expressionda -----------------------------------------
export const fullName2=function(firstName, lastName){
    console.log(`${firstName} ${lastName}`)
}



// ----------------------------- arrow functionda ----------------------------------------------
export const fullName3=(firstName, lastName)=>{
    console.log(`${firstName} ${lastName}`)
}




// 5-misol

// ----------------------------- function declaration ------------------------------------------
export function rectanglePerimeter(length, width){
    console.log(`${(length+width)*2}`)
}


// ----------------------------- function expressionda -----------------------------------------
export const rectanglePerimeter2=function(length, width){
    console.log(`${(length+width)*2}`)
}


// ----------------------------- arrow functionda ----------------------------------------------
export const rectanglePerimeter3=(length, width)=>{
    console.log(`${(length+width)*2}`)
}


// 6-misol

// ----------------------------- function declaration ------------------------------------------
export function triangleSides(a, b, c) {
  console.log(`Tomon a: ${a}`);
  console.log(`Tomon b: ${b}`);
  console.log(`Tomon c: ${c}`);
}

// ----------------------------- function expressionda -----------------------------------------
export const triangleSides2 = function(a, b, c) {
  console.log(`Tomon a: ${a}`);
  console.log(`Tomon b: ${b}`);
  console.log(`Tomon c: ${c}`);
}

// ----------------------------- arrow functionda ----------------------------------------------
export const triangleSides3 =(a, b, c)=> {
  console.log(`Tomon a: ${a}`);
  console.log(`Tomon b: ${b}`);
  console.log(`Tomon c: ${c}`);
}

// 7-misol

// ----------------------------- function declaration ------------------------------------------
export function squareNumber(number){
    console.log(Math.pow(number, 2))
}


// ----------------------------- function expressionda -----------------------------------------
export const squareNumber2 = function(number){
    console.log(Math.pow(number, 2))
}


// ----------------------------- arrow functionda ----------------------------------------------
export const squareNumber3 = (number) => {
    console.log(Math.pow(number, 2))
}


// 8-misol

// ----------------------------- function declaration ------------------------------------------
export function animalInfo(name, age){
    console.log(`Bu ${name} ${age} yoshda`);
}


// ----------------------------- function expressionda -----------------------------------------
export const animalInfo2 = function(name, age){
    console.log(`Bu ${name} ${age} yoshda`);
}

// ----------------------------- arrow functionda ----------------------------------------------
export const animalInfo3 = (name, age) => {
    console.log(`Bu ${name} ${age} yoshda`);
}


// 9-misol

// ----------------------------- function declaration ------------------------------------------
export function sayHello() {
  console.log("Salom Dunyo!");
}


// ----------------------------- function expressionda -----------------------------------------
export const sayHello2 = function() {
  console.log("Salom Dunyo!");
}


// ----------------------------- arrow functionda ----------------------------------------------
export const sayHello3 = () =>  {
  console.log("Salom Dunyo!");
}


// 10-misol

// ----------------------------- function declaration ------------------------------------------
export function printNmaes(name1, name2, name3, name4, name5) {
  console.log(name1);
  console.log(name2);
  console.log(name3);
  console.log(name4);
  console.log(name5);
}

// ----------------------------- function expressionda -----------------------------------------
export const printNmaes2 = function(name1, name2, name3, name4, name5) {
  console.log(name1);
  console.log(name2);
  console.log(name3);
  console.log(name4);
  console.log(name5);
}

// ----------------------------- arrow functionda ----------------------------------------------
export const printNmaes3 = (name1, name2, name3, name4, name5) => {
  console.log(name1);
  console.log(name2);
  console.log(name3);
  console.log(name4);
  console.log(name5);
}

// printNmaes("Ali", "Vali", "Gulbahor", "Zilola", "Javohir")

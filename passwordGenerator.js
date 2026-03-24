let letters = [
'A','B','C','D','E','F','G','H','I','J','K','L','M',
'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
'a','b','c','d','e','f','g','h','i','j','k','l','m',
'n','o','p','q','r','s','t','u','v','w','x','y','z'
];

let numbers = ['0','1','2','3','4','5','6','7','8','9'];

let symbols = [
'!','@','#','$','%','^','&','*','(',')',
'-','_','=','+','[',']','{','}',';',':',
'\'','"',',','.','<','>','/','?','|','\\'
];
let password1 = '';
let password2 = '';
let letterCode = '';
let numberCode = '';
let symbolCode = '';

function getLetter(){
 
  if(letterCode.length < 11 ){
for(i = 0; i < 11;i++){
let getLetters = Math.floor(Math.random() * letters.length);
let randomLetter = letters[getLetters];

 letterCode += randomLetter;
}}
}

function getNum(){
if(numberCode.length < 2){
for(i = 0; i < 2;i++){
let getNumbers = Math.floor(Math.random() * numbers.length);
let randomNum = numbers[getNumbers];
 
 numberCode += randomNum;
}}
}

function getSymbol(){
if(symbolCode.length < 1){
let getSymbols = Math.floor(Math.random() * symbols.length);
let randomSymbol = symbols[getSymbols];
 symbolCode = randomSymbol;
}
}


function generate(){
    getLetter();
  getSymbol();
  getNum();
password1 = letterCode + symbolCode + numberCode;
document.querySelector('.js-render-passcode-box1').innerText = password1;
letterCode = '';
symbolCode = '';
 numberCode = '';
 
 //password2
  getLetter();
  getSymbol();
  getNum();
 password2 = letterCode + symbolCode + numberCode;
document.querySelector('.js-render-passcode-box2').innerText = password2;
letterCode = '';
symbolCode = '';
 numberCode = '';
}

// //let info = document.querySelector('.activate').innerText = 'CLick to turn off symbols and numbers';
// console.log(info);

// document.querySelector('.activate').addEventListener('click', () => {
  
//  if(info === 'CLick to turn off symbols and numbers'){
//   info = 'click to Use symbols and numbers';
 
//   document.querySelector('.activate').innerText = info;
  
//  }else if(info === 'click to Use symbols and numbers'){
//   info = 'CLick to turn off symbols and numbers';
  
//   getSymbol();
//   getNum();
  
//   document.querySelector('.activate').innerText = info;
//  }
//   });

document.querySelector('.btn').addEventListener('click', () => {
  generate();
});


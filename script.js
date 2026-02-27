// console.log("hello bhaos");

let counter = 0;
 
let element = document.querySelector("#counter");


 let Increase = () => {
    counter++;
    element.innerText = counter;
}

let  chachu = () =>{
    counter--;
    element.innerHTML = counter;
}

let Reset = () => {
    counter = 0;
    element.innerText = counter;
}

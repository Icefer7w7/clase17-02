const buttonReference= document.getElementById('btnEmail')
const inputReference= document.getElementById('inputEmail')
const listReference = document.getElementById('list');

let names = ['sergio', 'juliana', 'dago', 'ku']
names.forEach((name)=>{
    let newElement = document.createElement('li');
    newElement.textContent = name;
    listReference.appendChild(newElement);
})

let numbers = [1,2,3,4];
let result = numbers.map((number)=>{
    return number * 2
});
console.log(numbers);
console.log(result);

buttonReference.addEventListener("click", ()=>{
    let newElement = document.createElement('li');
    newElement.textContent = inputReference.value;
    listReference.appendChild(newElement);

});
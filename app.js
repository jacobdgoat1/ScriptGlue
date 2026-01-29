
let name = prompt("What is your name?")

if(name === null){
    name = "anonymous wizard";
}else {
    name = name.trim();
}
let luckyInput = prompt("Pick a lucky number (0-100)")
let luckyNumber = parseInt(luckyInput);
const nameSpan = document.getElementById("studentName")
nameSpan.innerText = name;

function fixLucky(lucky) {
    if (isNaN(lucky)) {
        return "You don't have a lucky Number!"
    } else {
        return lucky.toString()
    }

}

let luckyOutput = fixLucky(luckyNumber);

const luckyNumberspan = document.getElementById("luckyNumber")
luckyNumberspan.innerText = luckyOutput;


const facts = [name, luckyOutput];

const statusMessageSpan = document.getElementById("statusMessage")
statusMessageSpan.innerText = facts.toString();
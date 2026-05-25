/*
document.writeln("Hello World");

window.alert("Nipah~");
document.getElementById("title").innerHTML = "AWAWAWAWAWAWAWAWAAWAWAWAWAWAWAWAWAWAWAWAWAWAWAWAWAWAAWAWAWAWAWAWAWA";

let nipah = window.prompt("Nipah?");

document.getElementById("nipah").innerHTML = nipah;

let resp = window.confirm("You Nipah?");

if (resp) {
    document.getElementById("resposta").innerHTML = "He likes to Nipah~"
} else {
    document.getElementById("resposta").innerHTML = "DEATH PENALTY, BRING IT FORTH"
}
*/

function writeName() {
    let name = document.getElementById("nome").value;
    const answer = document.getElementById("containerAnswer");
    answer.innerHTML = "My name is " + name;
    //answer.innerHTML = "Graphics Design Is My Passion";
    answer.style.height = "150px";
    answer.style.backgroundImage = "linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)";
    answer.style.fontSize = "55px";
}
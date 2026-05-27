function calcularIdade() {
    let anoNasc = document.getElementById("i-nasc-ano").value;
    const currentYear = new Date().getFullYear();
    let idade = currentYear - anoNasc;
    console.log(anoNasc);
    console.log(currentYear);
    console.log(idade);
    document.getElementById("resultado").innerHTML = "Você tem " + (idade) + " anos!";
}
function calcularIdade() {
    let data = new Date();
    console.log(document.getElementById("i-day-nasc").value);
    console.log(document.getElementById("sel-month-nasc").value);
    console.log(document.getElementById("i-year-nasc").value);
    console.log(data);

    diaNasc = document.getElementById("i-day-nasc").value;
    mesNasc = document.getElementById("sel-month-nasc").value;
    anoNasc = document.getElementById("i-year-nasc").value;

    dataNasc = new Date(anoNasc, mesNasc, diaNasc);
    console.log(dataNasc);

    console.log(idade = data - dataNasc);
}
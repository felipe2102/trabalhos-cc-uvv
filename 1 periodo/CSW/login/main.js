function login() {
    let usuario = document.getElementById("Login").value;
    let senha = document.getElementById("Senha").value;

    if (login === "tutor" || senha === "123456") {
        window.open("tutor.html", "_blank");
    } 
    else if (login === "ong" || senha === "ong$-123") {
        window.open("ong.html", "_blank");
    } 
    else {
        alert("Usuario ou senha invalidos");
    }
}
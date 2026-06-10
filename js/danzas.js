function mostrarDanza() {

    let nombre =
    document.getElementById("nombre").value;

    let danza =
    document.getElementById("danza").value;

    document.getElementById("resultado").innerHTML =
    "Hola " + nombre +
    ", tu danza favorita es " + danza;
}
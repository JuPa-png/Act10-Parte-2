class IMC {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
    }

    calcularIMC() {
        const imc = this.peso / (this.altura * this.altura);
        return imc.toFixed(2);
    }

    obtenerCategoria() {
        const imc = this.calcularIMC();
        let categoria = "";
        let imagen = "";

        if (imc < 18.5) {
            categoria = "Bajo peso";
            imagen = "images/bajopeso.jpg";
        } else if (imc >= 18.5 && imc < 24.9) {
            categoria = "Peso normal";
            imagen = "images/pesonormal.jpg";
        } else if (imc >= 25 && imc < 29.9) {
            categoria = "Sobrepeso";
            imagen = "images/sobrepeso.jpg";
        } else {
            categoria = "Obesidad";
            imagen = "images/obesidad.jpg";
        }

        return { categoria, imagen, imc };
    }

    
    generarResumen() {
        const datos = this.obtenerCategoria();
        return `Tu IMC es: ${datos.imc} <br>
        Categoría: ${datos.categoria}`;
    }
}


document.getElementById('forma').addEventListener("submit", function (e) {
    e.preventDefault(); 

   
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);


    const objIMC = new IMC(peso, altura);

    const resumen = objIMC.generarResumen();
    const datos = objIMC.obtenerCategoria();

    document.getElementById('resumen').innerHTML = resumen;
    document.getElementById('imagen').src = datos.imagen;
    document.getElementById('imagen').alt = datos.categoria;
});

function calcularIMC() {
    var weight = Number(document.getElementById('weight').value);
    var height = Number(document.getElementById('height').value);

    if (weight <= 0 || height <= 0 || !Number.isFinite(weight) || !Number.isFinite(height)) {
        document.getElementById('result').textContent = 'Digite um peso e uma altura válidos.';
        document.getElementById('classification').textContent = '';
        return;
    }

    var result = weight / (height * height);
    document.getElementById('result').textContent = 'Seu IMC é: ' + result.toFixed(2);

    if (result < 18.5) {
        document.getElementById('classification').textContent = 'Classificação: Abaixo do peso';
    }
    else if (result < 25) {
        document.getElementById('classification').textContent = 'Classificação: Peso normal';
    }
    else if (result < 30) {
        document.getElementById('classification').textContent = 'Classificação: Sobrepeso';
    }
    else {
        document.getElementById('classification').textContent = 'Classificação: Obesidade';
    }
}
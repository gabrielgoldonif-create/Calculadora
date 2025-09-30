function calcular()

{
 
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  if (!peso || !altura) {
    document.getElementById("resultado").innerText = "Preencha os dois campos.";
    return;
  }

  let imc = peso / (altura * altura);
  document.getElementById("resultado").innerText = "IMC: " + imc.toFixed(2);
}
// número secreto fixo //
let numeroSecreto = 53;
let maxTentativas = 5;
let tentativasRestantes;

const $chute = document.getElementById("chute");
const $btnChutar = document.getElementById("btnChutar");
const $btnReiniciar = document.getElementById("btnReiniciar");
const $mensagem = document.getElementById("mensagem");
const $tentativas = document.getElementById("tentativas");

function iniciarJogo(){
  tentativasRestantes = maxTentativas;
  $chute.value = "";
  $chute.disabled = false;
  $btnChutar.disabled = false;
  $btnReiniciar.hidden = true;
  mostrarMensagem("Digite um número e clique em Chutar.");
  mostrarTentativas();
  $chute.focus();
}

function mostrarMensagem(txt){
  $mensagem.textContent = txt;
}

function mostrarTentativas(){
  $tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
}

function encerrarJogo(txtFinal){
  mostrarMensagem(txtFinal);
  $chute.disabled = true;
  $btnChutar.disabled = true;
  $btnReiniciar.hidden = false;
}

function chutar(){
  const valor = $chute.value.trim();
  const palpite = parseInt(valor, 10);

  // Validação
  if(Number.isNaN(palpite) || palpite < 1 || palpite > 100){
    mostrarMensagem("⚠️ Digite um número válido entre 1 e 100.");
    $chute.focus();
    return;
  }

  if(palpite === numeroSecreto){
    encerrarJogo("🎉 Você acertou!");
    $tentativas.textContent = "";
    return;
  }

  // dica//
  if(palpite < numeroSecreto){
    mostrarMensagem("⬆️ O número secreto é MAIOR.");
  } else {
    mostrarMensagem("⬇️ O número secreto é MENOR.");
  }

  // atualiza tentativas //
  tentativasRestantes--;
  mostrarTentativas();

  if(tentativasRestantes === 0){
    encerrarJogo(`❌ Você perdeu! O número secreto era ${numeroSecreto}.`);
    $tentativas.textContent = "";
  } else {
    $chute.select(); // facilita digitar o próximo palpite
  }
}

// eventos //
$btnChutar.addEventListener("click", chutar);
$btnReiniciar.addEventListener("click", iniciarJogo);

// permitir Enter no input
$chute.addEventListener("keydown", (e) => {
  if(e.key === "Enter") chutar();
});

// inicia tudo //
iniciarJogo();


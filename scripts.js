let cardholder = document.querySelector("#cardholder");
let cardNumber = document.querySelector("#card-number");
let inputMonth = document.querySelector("#month");
let inputYear = document.querySelector("#year");
let inputCvc = document.querySelector("#cvc-input");
let confirmButton = document.querySelector("#confirm-btn");
let cardForm = document.querySelector("#card-form");
// elementos dos cartões:

// parte da frente
let frontNumber = document.querySelector("#front-number");
let frontName = document.querySelector("#front-name");
let monthCard = document.querySelector("#month-card");
let yearCard = document.querySelector("#year-card");
// parte de trás
let cvc = document.querySelector("#cvc");

cardForm.addEventListener("submit", function (event) {
  event.preventDefault();
  submitEvent();
});

// função para validar o formulário
function submitEvent() {
  // Pegar o elemento que vai mostrar a mensagem de erro
  let nameError = document.querySelector("#name-error");

  // Verificar se o campo está vazio
  if (cardholder.value == "") {
    // Mostrar a mensagem de erro
    nameError.textContent = "Can't be blank";
    // Adicionar borda vermelha no input
    cardholder.classList.add("input-error");
  } else {
    // Se estiver preenchido, limpar o erro
    nameError.textContent = "";
    cardholder.classList.remove("input-error");
  }

  if (cardNumber.value == "") {
    console.log("O input não pode estar vazio");
  }

  if (inputMonth.value == "") {
    console.log("O input não pode estar vazio");
  }

  if (inputYear.value == "") {
    console.log("O input não pode estar vazio");
  }
}

// funções para renderizar o que é digitado no cartão
cardholder.addEventListener("input", function (event) {
  const nameTyped = event.target.value;
  frontName.textContent = nameTyped.toUpperCase();
});

cardNumber.addEventListener("input", function (event) {
  let numberTyped = event.target.value;
  if (numberTyped.length > 0) {
    numberTyped = numberTyped.replace(/(.{4})/g, "$1 ").trim();
  }
  frontNumber.textContent = numberTyped;
});

inputMonth.addEventListener("input", function (event) {
  const monthTyped = event.target.value;
  monthCard.textContent = monthTyped;
});

inputYear.addEventListener("input", function (event) {
  const yearTyped = event.target.value;
  yearCard.textContent = yearTyped;
});

inputCvc.addEventListener("input", function (event) {
  const cvcTyped = event.target.value;
  cvc.textContent = cvcTyped;
});

// função pra permitir só letras
function permitirApenasLetras(input) {
  const regex = /[^a-zA-ZáéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇ\s]/g;
  input.value = input.value.replace(regex, "");
}

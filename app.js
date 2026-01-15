const opt1 = document.getElementById("checkbox1");
const opt2 = document.getElementById("checkbox2");
const opt3 = document.getElementById("checkbox3");

const show1 = document.getElementById("show1");
const show2 = document.getElementById("show2");
const show3 = document.getElementById("show3");

function toggleChecks(event) {
  var InputEvent = event.target;
  if (opt1.checked) {
    // OPCION 1 SELECCIONADA
    // ENTONCES
    // OPCIONES 2 Y 3 OCULTAS
    // OPCION 1 VISIBLE

    show1.classList.remove("hide");
    show1.classList.add("show");
    show2.classList.add("hide");
    show3.classList.add("hide");
  } else if (opt2.checked) {
    // OPCION 2 SELECCIONADA
    // ENTONCES
    // OPCIONES 1 Y 3 OCULTAS
    // OPCION 2 VISIBLE

    show2.classList.remove("hide");
    show2.classList.add("show");
    //show1.classList.add("hide");
    show3.classList.add("hide");
  } else if (opt3.checked) {
    // OPCION 3 SELECCIONADA
    // ENTONCES
    // OPCIONES 1 Y 2 OCULTAS
    // OPCION 3 VISIBLE

    show3.classList.remove("hide");
    show3.classList.add("show");
    show1.classList.add("hide");
    show2.classList.add("hide");
  } else if (opt3.checked) {
    alert("Option 3 selected");
  }
  console.log("inputEven:", InputEvent);
}

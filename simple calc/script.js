function appendValue(val) {
  document.getElementById("display").value += val;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function deleteLast() {
  let current = document.getElementById("display").value;
  document.getElementById("display").value = current.slice(0, -1);
}

function calculate() {
  let exp = document.getElementById("display").value;
  try {
    document.getElementById("display").value = eval(exp);
  } catch {
    document.getElementById("display").value = "Error";
  }
}

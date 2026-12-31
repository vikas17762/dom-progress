let heading = document.querySelector("#heading");
let form = document.querySelector("#form");
let firstLabel = document.querySelector("#first");
let secondLabel = document.querySelector("#second");
let operationLabel = document.querySelector("#operation");
let firstValue = document.querySelector("#first-value");
let secondValue = document.querySelector("#second-value");
let operationValue = document.querySelector("#operation-value");
let time = document.querySelector("#time-value");
let calculateBtn = document.querySelector("#calculate-btn");
let histry = document.querySelector("#histry");
let mode = "normal";
function calculate() {
  let result = 0;
  const valueOne = Number(firstValue.value.trim());
  const valueSecond = Number(secondValue.value.trim());
  const valueOp = operationValue.value.trim();
  const valueTime = Number(time.value.trim());
  if (valueOne === 0 || valueSecond === 0) {
    result = `error somting is missing`;
  } else if (mode === "discount") {
    let dis = (valueOne * valueSecond) / 100;
    result = `${valueOne} discount of ${valueSecond} = ${valueOne - dis}`;
  } else if (mode === "gst") {
    let gst = (valueOne * valueSecond) / 100;
    result = `Net Amount ${valueOne}  GST ${gst} (${valueSecond}%)   Gross Amount ${valueOne + gst}`;
  } else if (mode === "interst") {
    let i = ((valueOne * valueSecond) / 100) * valueTime;
    result = `Principal Amount ${valueOne}  Rate ${valueSecond} Interst of ${i} total Amount ${valueOne + i} `;
  } else if (valueOp === "+") {
    result = `${valueOne} + ${valueSecond} = ${valueOne + valueSecond}`;
  } else if (valueOp === "-") {
    result = `${valueOne} - ${valueSecond} = ${valueOne - valueSecond}`;
  } else if (valueOp === "*") {
    result = `${valueOne} * ${valueSecond} = ${valueOne * valueSecond}`;
  } else if (valueOp === "/") {
    result = `${valueOne} / ${valueSecond} = ${valueOne / valueSecond}`;
  } else if (valueOp === "%") {
    result = `${valueOne} % ${valueSecond} = ${valueOne % valueSecond}`;
  } else if (valueOp === "**") {
    result = `${valueOne} ** ${valueSecond} = ${valueOne ** valueSecond}`;
  } else if (valueOne === "" || valueSecond === "" || valueOp === "") {
    result = "enter valid entery";
  } else {
    {
      result = "enter valid entery";
    }
  }
  const li = document.createElement("li");
  li.textContent = result;
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "delete";

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    li.remove();
  });
  deleteBtn.style.border = "none";
  deleteBtn.style.marginLeft = "5px";
  deleteBtn.style.marginBottom = "5px";
  li.appendChild(deleteBtn);
  histry.appendChild(li);
}

function changeMode(newmode, tilte, firstText, secondText) {
  mode = newmode;
  heading.textContent = tilte;
  firstLabel.textContent = firstText;
  secondLabel.textContent = secondText;
  document.querySelector("#section-op").style.display =
    mode === "normal" ? "flex" : "none";

  document.querySelector("#section-time").style.display =
    mode === "interst" ? "flex" : "none";
  firstValue.value = "";
  secondValue.value = "";
  operationValue.value = "";
}
document.querySelector("#normal-cal").addEventListener("click", () => {
  changeMode("normal", "calculater", "First Value", "Second Value");
});
document.querySelector("#discount-cal").addEventListener("click", () => {
  changeMode("discount", "discount-cal", "Total Amount", "Discount (%) ");
});
document.querySelector("#gst-cal").addEventListener("click", () => {
  changeMode("gst", "GST Cal", "Amount", "GST (%)");
});
document.querySelector("#interst-cal").addEventListener("click", () => {
  changeMode(
    "interst",
    "Interst Cal",
    "Principle Amount",
    "Rate of Intrest(%)",
  );
});

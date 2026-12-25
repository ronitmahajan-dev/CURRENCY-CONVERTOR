import { countryList } from "./codes.js";

const API = "https://latest.currency-api.pages.dev/v1/currencies/eur.json";

const input = document.querySelector("input");
const selects = document.querySelectorAll("select");
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let amount = input.value;
  console.log(amount);

  for (let select of selects) {
    let selected = select.value;
    console.log(selected);
  }
});

for (let value of Object.keys(countryList)) {
  for (let select of selects) {
    let option = document.createElement("option");
    option.innerText = value;
    select.append(option);
  }
}

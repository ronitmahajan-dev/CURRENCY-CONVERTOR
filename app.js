import { countryList } from "./codes.js";

const API = "https://latest.currency-api.pages.dev/v1/currencies/eur.json";

const input = document.querySelector("input");
const selects = document.querySelectorAll("select");
const flags = document.querySelectorAll("img");
const btn = document.querySelector("button");

for (let key of Object.keys(countryList)) {
  for (let select of selects) {
    let option = document.createElement("option");
    option.innerText = key;
    select.append(option);
  }
}

btn.addEventListener("click", () => {
  let amount = input.value;

  let key1 = selects[0].value;
  let value1 = countryList[key1];

  flags[0].src = `https://flagsapi.com/${value1}/shiny/64.png`;
  flags[0].style.display = "block";

  let key2 = selects[1].value;
  let value2 = countryList[key2];

  flags[1].src = `https://flagsapi.com/${value2}/shiny/64.png`;
  flags[1].style.display = "block";
});

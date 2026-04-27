// check input values
const button = document.getElementById("check-btn");
const input = document.getElementById("text-input");

function textMatch(text) {
  const regex = /hello/i;
  return regex.test(text);
}

button.addEventListener("click", () => {
  if (!input.value) return alert("Please input a value");
});

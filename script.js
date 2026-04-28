// check input values
const button = document.getElementById("check-btn");
const input = document.getElementById("text-input");
const result = document.getElementById("result");

function textMatch(salem) {
  const regex = /[a-zA-Z0-9]/i;

  const reversedSalem = salem
    .split("")
    .reverse()
    .filter((letter) => regex.test(letter))
    .join("")
    .toLowerCase();

  const forwardSalem = salem
    .split("")
    .filter((letter2) => regex.test(letter2))
    .join("")
    .toLowerCase();

  return reversedSalem === forwardSalem;
}

button.addEventListener("click", () => {
  if (!input.value) return alert("Please input a value");
  result.textContent = textMatch(input.value)
    ? `Results: ${input.value} is a palindrome`
    : `Results: ${input.value} is not a palindrome`;
});

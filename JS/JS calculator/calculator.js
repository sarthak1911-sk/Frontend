const result = document.getElementById("result");

const buttons = document.querySelectorAll(".calculator .btn");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    switch (value) {
      case "C":
        result.value = "";
        break;
      case "⌫":
        result.value = result.value.slice(0, -1);
        break;
      case "=":
        try {
          result.value = eval(result.value);
        } catch (error) {
          result.value = "Error";
        }
        break;
      default:
        result.value += value;
        break;
    }
  });
});

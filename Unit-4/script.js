 const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const resultBox = document.getElementById("resultBox");

    function getNumbers() {
      const a = parseFloat(num1Input.value);
      const b = parseFloat(num2Input.value);

      if (isNaN(a) || isNaN(b)) {
        resultBox.textContent = "Please enter both numbers";
        resultBox.style.color = "#b91c1c";
        return null;
      }

      resultBox.style.color = "#22223b";
      return { a, b };
    }

    function add(a, b) {
      return a + b;
    }

    function subtract(a, b) {
      return a - b;
    }

    function multiply(a, b) {
      return a * b;
    }

    function divide(a, b) {
      if (b === 0) {
        return null;
      }
      return a / b;
    }

    function showResult(text, isError = false) {
      resultBox.textContent = text;
      resultBox.style.color = isError ? "#b91c1c" : "#22223b";
    }

    document.getElementById("addBtn").addEventListener("click", () => {
      const nums = getNumbers();
      if (nums) showResult(`Result: ${add(nums.a, nums.b)}`);
    });

    document.getElementById("subBtn").addEventListener("click", () => {
      const nums = getNumbers();
      if (nums) showResult(`Result: ${subtract(nums.a, nums.b)}`);
    });

    document.getElementById("mulBtn").addEventListener("click", () => {
      const nums = getNumbers();
      if (nums) showResult(`Result: ${multiply(nums.a, nums.b)}`);
    });

    document.getElementById("divBtn").addEventListener("click", () => {
      const nums = getNumbers();
      if (!nums) return;

      const output = divide(nums.a, nums.b);
      if (output === null) {
        showResult("Cannot divide by zero!", true);
      } else {
        showResult(`Result: ${output}`);
      }
    });
"use client";

import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  // Handle number button clicks
  function handleNumber(num: string) {
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      // Replace 0 with the number, or append to existing
      setDisplay(display === "0" ? num : display + num);
    }
  }

  // Handle decimal point
  function handleDecimal() {
    if (waitingForSecond) {
      setDisplay("0.");
      setWaitingForSecond(false);
      return;
    }
    // Only add decimal if there isn't one already
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }

  // Handle operator buttons (+, -, ×, ÷)
  function handleOperator(op: string) {
    setFirstNumber(display);
    setOperator(op);
    setWaitingForSecond(true);
  }

  // Calculate the result
  function calculate() {
    if (firstNumber === null || operator === null) return;

    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(display);
    let result = 0;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "×":
        result = num1 * num2;
        break;
      case "÷":
        result = num2 !== 0 ? num1 / num2 : 0;
        break;
    }

    // Round to avoid floating point issues
    setDisplay(String(Math.round(result * 100000000) / 100000000));
    setFirstNumber(null);
    setOperator(null);
  }

  // Clear everything
  function handleClear() {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
  }

  // Delete last character
  function handleDelete() {
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  }

  // Toggle positive/negative
  function handleToggleSign() {
    setDisplay(String(parseFloat(display) * -1));
  }

  // Handle percentage
  function handlePercent() {
    setDisplay(String(parseFloat(display) / 100));
  }

  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-3xl p-6 shadow-2xl w-full max-w-xs">
        {/* Display Screen */}
        <div className="bg-gray-700 rounded-2xl p-4 mb-4">
          <div className="text-right text-white text-4xl font-light overflow-hidden">
            {display}
          </div>
          {operator && (
            <div className="text-right text-gray-400 text-sm mt-1">
              {firstNumber} {operator}
            </div>
          )}
        </div>

        {/* Calculator Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 - Clear, Delete, %, ÷ */}
          <button
            onClick={handleClear}
            className="bg-gray-600 hover:bg-gray-500 text-white text-xl font-medium rounded-xl h-14 transition-colors"
          >
            AC
          </button>
          <button
            onClick={handleDelete}
            className="bg-gray-600 hover:bg-gray-500 text-white text-xl font-medium rounded-xl h-14 transition-colors"
          >
            ⌫
          </button>
          <button
            onClick={handlePercent}
            className="bg-gray-600 hover:bg-gray-500 text-white text-xl font-medium rounded-xl h-14 transition-colors"
          >
            %
          </button>
          <button
            onClick={() => handleOperator("÷")}
            className={`${
              operator === "÷" ? "bg-orange-300" : "bg-orange-500 hover:bg-orange-400"
            } text-white text-2xl font-medium rounded-xl h-14 transition-colors`}
          >
            ÷
          </button>

          {/* Row 2 - 7, 8, 9, × */}
          <button
            onClick={() => handleNumber("7")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            7
          </button>
          <button
            onClick={() => handleNumber("8")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            8
          </button>
          <button
            onClick={() => handleNumber("9")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            9
          </button>
          <button
            onClick={() => handleOperator("×")}
            className={`${
              operator === "×" ? "bg-orange-300" : "bg-orange-500 hover:bg-orange-400"
            } text-white text-2xl font-medium rounded-xl h-14 transition-colors`}
          >
            ×
          </button>

          {/* Row 3 - 4, 5, 6, - */}
          <button
            onClick={() => handleNumber("4")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            4
          </button>
          <button
            onClick={() => handleNumber("5")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            5
          </button>
          <button
            onClick={() => handleNumber("6")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            6
          </button>
          <button
            onClick={() => handleOperator("-")}
            className={`${
              operator === "-" ? "bg-orange-300" : "bg-orange-500 hover:bg-orange-400"
            } text-white text-2xl font-medium rounded-xl h-14 transition-colors`}
          >
            −
          </button>

          {/* Row 4 - 1, 2, 3, + */}
          <button
            onClick={() => handleNumber("1")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            1
          </button>
          <button
            onClick={() => handleNumber("2")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            2
          </button>
          <button
            onClick={() => handleNumber("3")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            3
          </button>
          <button
            onClick={() => handleOperator("+")}
            className={`${
              operator === "+" ? "bg-orange-300" : "bg-orange-500 hover:bg-orange-400"
            } text-white text-2xl font-medium rounded-xl h-14 transition-colors`}
          >
            +
          </button>

          {/* Row 5 - +/-, 0, ., = */}
          <button
            onClick={handleToggleSign}
            className="bg-gray-700 hover:bg-gray-600 text-white text-xl font-medium rounded-xl h-14 transition-colors"
          >
            +/−
          </button>
          <button
            onClick={() => handleNumber("0")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            0
          </button>
          <button
            onClick={handleDecimal}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            .
          </button>
          <button
            onClick={calculate}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-xl h-14 transition-colors"
          >
            =
          </button>
        </div>

        {/* Footer */}
        <p className="text-gray-500 text-center text-xs mt-4">
          Beginner Calculator
        </p>
      </div>
    </main>
  );
}

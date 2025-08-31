import React, { useState } from "react";
import Button from "./Button";
import "../../src/components/styles/Calculator.css";

const Calculator: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<string>("");

  const handleButtonClick = (value: string) => {
    if (value === "=") {
      try {
        setResult(eval(input).toString());
      } catch (e) {
        setResult("Error");
      }
    } else if (value === "C") {
      setInput("");
      setResult("");
    } else if (value === "DEL") {
      setInput(input.slice(0, -1));
    } else if (value === ".") {
      if (input.slice(-1) !== "." && !isNaN(Number(input.slice(-1)))) {
        setInput(input + value);
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "C",
    "DEL",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
  ];

  return (
    <div className="calculator-container">
      <div className="display-screen">
        <div className="input">{input}</div>
        <div className="result">{result}</div>
      </div>
      <div className="button-grid">
        {buttons.map((label, index) => (
          <Button
            key={index}
            label={label}
            onClick={handleButtonClick}
            className={
              label === "="
                ? "equals"
                : label === "C"
                ? "clear"
                : label === "DEL"
                ? "del"
                : isNaN(Number(label))
                ? "operator"
                : ""
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Calculator;

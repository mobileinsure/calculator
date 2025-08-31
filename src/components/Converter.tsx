import React from "react";
import Button from "./Button";
import "../../src/components/styles/Calculator.css";

interface ConverterProps {
  input: string;
  onButtonClick: (value: string) => void;
  resultLabel1: string;
  resultValue1: string;
  resultLabel2: string;
  resultValue2: string;
}

const Converter: React.FC<ConverterProps> = ({
  input,
  onButtonClick,
  resultLabel1,
  resultValue1,
  resultLabel2,
  resultValue2,
}) => {
  const buttons = [
    "C",
    "DEL",
    "7",
    "8",
    "9",
    "4",
    "5",
    "6",
    "1",
    "2",
    "3",
    ".",
    "0",
  ];

  return (
    <div className="calculator-container">
      <div className="display-screen">
        <div className="input">{input}</div>
        <div className="result-area">
          <div className="result-item">
            <span className="result-label">{resultLabel1}:</span>
            <span className="result-value">{resultValue1}</span>
          </div>
          <div className="result-item">
            <span className="result-label">{resultLabel2}:</span>
            <span className="result-value">{resultValue2}</span>
          </div>
        </div>
      </div>
      <div className="button-grid">
        {buttons.map((label, index) => (
          <Button
            key={index}
            label={label}
            onClick={onButtonClick}
            className={label === "C" || label === "DEL" ? "clear-del" : ""}
          />
        ))}
      </div>
    </div>
  );
};

export default Converter;

import React, { useState, useEffect } from "react";
import Calculator from "./components/Calculator";
import Converter from "./components/Converter";
import "./components/styles/Calculator.css";

type AppMode = "calculator" | "temperature" | "length";

function App() {
  const [mode, setMode] = useState<AppMode>("calculator");
  const [inputValue, setInputValue] = useState<string>("");
  const [tempResults, setTempResults] = useState<{
    celsius: string;
    kelvin: string;
  }>({ celsius: "", kelvin: "" });
  const [lengthResults, setLengthResults] = useState<{
    millimeters: string;
    yards: string;
  }>({ millimeters: "", yards: "" });

  useEffect(() => {
    if (inputValue === "" || isNaN(Number(inputValue))) {
      setTempResults({ celsius: "", kelvin: "" });
      setLengthResults({ millimeters: "", yards: "" });
      return;
    }
    const num = parseFloat(inputValue);
    if (mode === "temperature") {
      const c = ((num - 32) * 5) / 9;
      const k = c + 273.15;
      setTempResults({
        celsius: c.toFixed(2),
        kelvin: k.toFixed(2),
      });
    } else if (mode === "length") {
      const mm = num * 25.4;
      const yd = num / 36;
      setLengthResults({
        millimeters: mm.toFixed(2),
        yards: yd.toFixed(2),
      });
    }
  }, [inputValue, mode]);

  const handleButtonClick = (value: string) => {
    if (value === "C") {
      setInputValue("");
    } else if (value === "DEL") {
      setInputValue(inputValue.slice(0, -1));
    } else if (value === ".") {
      if (!inputValue.includes(".")) {
        setInputValue(inputValue + value);
      }
    } else {
      setInputValue(inputValue + value);
    }
  };

  const renderContent = () => {
    switch (mode) {
      case "calculator":
        return <Calculator />;
      case "temperature":
        return (
          <Converter
            input={inputValue}
            onButtonClick={handleButtonClick}
            resultLabel1="Celsius"
            resultValue1={tempResults.celsius}
            resultLabel2="Kelvin"
            resultValue2={tempResults.kelvin}
          />
        );
      case "length":
        return (
          <Converter
            input={inputValue}
            onButtonClick={handleButtonClick}
            resultLabel1="Millimeters"
            resultValue1={lengthResults.millimeters}
            resultLabel2="Yards"
            resultValue2={lengthResults.yards}
          />
        );
      default:
        return <Calculator />;
    }
  };

  return (
    <div className="app-container">
      <div className="mode-tabs">
        <button
          className={`tab-button ${mode === "calculator" ? "active" : ""}`}
          onClick={() => {
            setMode("calculator");
            setInputValue("");
          }}
        >
          Calculator
        </button>
        <button
          className={`tab-button ${mode === "temperature" ? "active" : ""}`}
          onClick={() => {
            setMode("temperature");
            setInputValue("");
          }}
        >
          Temp
        </button>
        <button
          className={`tab-button ${mode === "length" ? "active" : ""}`}
          onClick={() => {
            setMode("length");
            setInputValue("");
          }}
        >
          Length
        </button>
      </div>
      {renderContent()}
    </div>
  );
}

export default App;

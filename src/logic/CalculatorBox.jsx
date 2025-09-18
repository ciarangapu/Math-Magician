import React, { useState } from "react";
import "./CalculatorPages.css";

const CalculatorBox = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => setInput(input + value);
  const handleClear = () => {
    setInput("");
    setResult("");
  };
  const handleDelete = () => setInput(input.slice(0, -1));
  const handleCalculate = () => {
    try {
      // eslint-disable-next-line no-eval
      setResult(eval(input));
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="calculator-container">
      <div className="display">
        <div className="input">{input || "0"}</div>
        <div className="result">{result}</div>
      </div>
      <div className="buttons">
        <button className="btn clear" onClick={handleClear}>C</button>
        <button className="btn" onClick={handleDelete}>DEL</button>
        <button className="btn" onClick={() => handleClick("%")}>%</button>
        <button className="btn operator" onClick={() => handleClick("/")}>÷</button>

        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn operator" onClick={() => handleClick("*")}>×</button>

        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn operator" onClick={() => handleClick("-")}>−</button>

        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>
        <button className="btn operator" onClick={() => handleClick("+")}>+</button>

        <button className="btn zero" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
        <button className="btn equal" onClick={handleCalculate}>=</button>
      </div>
    </div>
  );
};

export default CalculatorBox;

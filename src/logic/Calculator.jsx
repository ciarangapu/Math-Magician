import React from "react";
import CalculatorBox from "../logic/CalculatorBox"; // our actual calculator component
import '../App.css'
const Calculator = () => {
  return (
    <div className="calculator-page">
      <div className="math-text">
        <h2 className="cal-h2">Let’s do some math!</h2>
      </div>
      <div className="math-calculator">
        <CalculatorBox />
      </div>
    </div>
  );
};

export default Calculator;

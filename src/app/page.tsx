"use client";

import { useState } from "react";

export default function Home() {
  const [firstNumber, setFirstNumber] = useState(12);
  const [secondNumber, setSecondNumber] = useState(8);

  const sum = firstNumber + secondNumber;

  return (
    <main className="calculator-shell">
      <section className="calculator-card" aria-labelledby="calculator-title">
        <div className="eyebrow">QUICK CALCULATION</div>
        <div className="heading-row">
          <div>
            <h1 id="calculator-title">Add two numbers</h1>
            <p className="intro">Enter your values and get an instant result.</p>
          </div>
          <div className="operation-mark" aria-hidden="true">+</div>
        </div>

        <div className="result-panel" aria-live="polite">
          <span className="result-label">CURRENT SUM</span>
          <output className="result-value">{sum}</output>
        </div>

        <div className="inputs-row">
          <label className="number-field">
            <span>First number</span>
            <input
              type="number"
              value={firstNumber}
              onChange={(event) => setFirstNumber(Number(event.target.value))}
              aria-label="First number"
            />
          </label>
          <span className="plus-sign" aria-hidden="true">+</span>
          <label className="number-field">
            <span>Second number</span>
            <input
              type="number"
              value={secondNumber}
              onChange={(event) => setSecondNumber(Number(event.target.value))}
              aria-label="Second number"
            />
          </label>
        </div>

        <p className="equation" aria-label={`${firstNumber} plus ${secondNumber} equals ${sum}`}>
          {firstNumber} <span>+</span> {secondNumber} <span>=</span> {sum}
        </p>
      </section>
      <p className="footer-note">A small tool for clear thinking.</p>
    </main>
  );
}

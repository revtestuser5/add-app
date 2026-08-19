"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secondNumber, setSecondNumber] = useState("");
  const [sum, setSum] = useState<number | null>(null);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (firstNumber.trim() === "" || secondNumber.trim() === "") {
      setSum(null);
      setError("Enter both numbers to calculate their sum.");
      return;
    }

    setError("");
    setSum(Number(firstNumber) + Number(secondNumber));
  }

  function handleReset() {
    setFirstNumber("");
    setSecondNumber("");
    setSum(null);
    setError("");
  }

  return (
    <main className="app-shell">
      <div className="calculator-layout">
        <header className="intro">
          <div className="eyebrow"><span className="eyebrow-mark" /> Quick calculation</div>
          <h1>Add two numbers.<br /><em>See the answer.</em></h1>
          <p>A focused little tool for getting to the right result without the extra steps.</p>
        </header>

        <section className="calculator-card" aria-labelledby="calculator-title">
          <div className="card-heading">
            <div>
              <p className="card-kicker">The sum of</p>
              <h2 id="calculator-title">Two inputs</h2>
            </div>
            <span className="operator" aria-hidden="true">+</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="inputs-row">
              <label className="field">
                <span>First number</span>
                <input
                  type="number"
                  inputMode="decimal"
                  value={firstNumber}
                  onChange={(event) => setFirstNumber(event.target.value)}
                  placeholder="0"
                  aria-describedby={error ? "form-error" : undefined}
                />
              </label>
              <div className="plus-divider" aria-hidden="true">+</div>
              <label className="field">
                <span>Second number</span>
                <input
                  type="number"
                  inputMode="decimal"
                  value={secondNumber}
                  onChange={(event) => setSecondNumber(event.target.value)}
                  placeholder="0"
                  aria-describedby={error ? "form-error" : undefined}
                />
              </label>
            </div>

            {error && <p className="form-error" id="form-error" role="alert">{error}</p>}

            <button className="calculate-button" type="submit">
              Calculate sum <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className={`result-panel${sum !== null ? " has-result" : ""}`} aria-live="polite">
            <span className="result-label">Result</span>
            <strong>{sum === null ? "—" : sum.toLocaleString()}</strong>
            {sum !== null && <span className="result-note">calculated just now</span>}
          </div>

          <button className="reset-button" type="button" onClick={handleReset}>Clear inputs</button>
        </section>
      </div>
      <footer>Simple arithmetic, clearly presented <span aria-hidden="true">·</span> No data is stored</footer>
    </main>
  );
}

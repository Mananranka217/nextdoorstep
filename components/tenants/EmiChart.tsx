"use client";

import { useState } from "react";

type Year = { year: number; principal: number; interest: number; balance: number };

/** Month-by-month amortisation, summed into loan years. */
export function yearlySplit(loan: number, annualRate: number, years: number, emi: number): Year[] {
  const r = annualRate / 1200;
  let balance = loan;
  return Array.from({ length: years }, (_, i) => {
    let principal = 0;
    let interest = 0;
    for (let m = 0; m < 12; m++) {
      const int = balance * r;
      const pri = Math.min(emi - int, balance);
      interest += int;
      principal += pri;
      balance -= pri;
    }
    return { year: i + 1, principal, interest, balance: Math.max(balance, 0) };
  });
}

export default function EmiChart({ data, format }: { data: Year[]; format: (n: number) => string }) {
  const [picked, setPicked] = useState(1);
  const sel = data[Math.min(picked, data.length) - 1];
  // Every year pays 12 equal EMIs, so all bars share one full height.
  const yearly = data[0].principal + data[0].interest;

  return (
    <div className="emi-chart">
      <div className="emi-chart-head">
        <h3>Where your EMIs go, year by year</h3>
        <ul className="emi-legend">
          <li><i className="emi-swatch emi-principal" />Principal</li>
          <li><i className="emi-swatch emi-interest" />Interest</li>
        </ul>
      </div>

      <p className="emi-readout" aria-live="polite">
        <strong>Year {sel.year}:</strong> principal {format(sel.principal)} · interest {format(sel.interest)} · balance left {format(sel.balance)}
      </p>

      <div className="emi-bars">
        {data.map((d) => (
          <button
            key={d.year}
            type="button"
            className={`emi-bar${d.year === sel.year ? " is-active" : ""}`}
            aria-label={`Year ${d.year}: principal ${format(d.principal)}, interest ${format(d.interest)}`}
            onMouseEnter={() => setPicked(d.year)}
            onFocus={() => setPicked(d.year)}
            onClick={() => setPicked(d.year)}
          >
            <span className="emi-interest" style={{ height: `${(d.interest / yearly) * 100}%` }} />
            <span className="emi-principal" style={{ height: `${(d.principal / yearly) * 100}%` }} />
          </button>
        ))}
      </div>
      <div className="emi-axis" aria-hidden="true">
        <span>Year 1</span>
        <span>Year {data.length}</span>
      </div>

      <details className="emi-table">
        <summary>See the numbers</summary>
        <table>
          <thead>
            <tr><th>Year</th><th>Principal</th><th>Interest</th><th>Balance left</th></tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.year}>
                <td>{d.year}</td><td>{format(d.principal)}</td><td>{format(d.interest)}</td><td>{format(d.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

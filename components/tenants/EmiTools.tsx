"use client";

import { useState } from "react";
import { emiFor } from "@/lib/emi";

type Props = { loan: number; rate: number; years: number; format: (n: number) => string };

/** Runs the loan month by month with extra payments; the EMI stays the same, so the tenure shrinks. */
function payOff(loan: number, rate: number, emi: number, monthly: number, yearly: number, once: number) {
  const r = rate / 1200;
  let balance = loan;
  let interest = 0;
  let months = 0;
  while (balance > 0.5 && months < 600) {
    months++;
    const int = balance * r;
    interest += int;
    let pay = emi - int + monthly;
    if (months % 12 === 0) pay += yearly;
    if (months === 12) pay += once;
    balance -= Math.min(pay, balance);
  }
  return { interest, months };
}

const duration = (m: number) => {
  const y = Math.floor(m / 12);
  const rest = m % 12;
  return [y ? `${y} yr` : "", rest ? `${rest} mo` : ""].filter(Boolean).join(" ") || "0 mo";
};

function Amount({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="emi-input" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type="number" inputMode="decimal" min={0} value={value} placeholder="0" onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

const num = (v: string) => Math.max(Number(v) || 0, 0);

export function Prepayment({ loan, rate, years, format }: Props) {
  const [monthly, setMonthly] = useState("5000");
  const [yearly, setYearly] = useState("");
  const [once, setOnce] = useState("");
  const emi = emiFor(loan, rate, years);
  const base = payOff(loan, rate, emi, 0, 0, 0);
  const fast = payOff(loan, rate, emi, num(monthly), num(yearly), num(once));

  return (
    <div className="emi-tool">
      <h3>Pay it off faster</h3>
      <p className="emi-tool-sub">Add extra payments and see what you save. Your EMI stays the same and the loan ends sooner.</p>
      <div className="emi-tool-inputs">
        <Amount id="pre-monthly" label="Extra every month (₹)" value={monthly} onChange={setMonthly} />
        <Amount id="pre-yearly" label="Extra once a year (₹)" value={yearly} onChange={setYearly} />
        <Amount id="pre-once" label="One-time, after year 1 (₹)" value={once} onChange={setOnce} />
      </div>
      <div className="emi-stats" aria-live="polite">
        <div><span>Interest saved</span><strong>{format(base.interest - fast.interest)}</strong></div>
        <div><span>Time saved</span><strong>{duration(base.months - fast.months)}</strong></div>
        <div><span>Loan closes in</span><strong>{duration(fast.months)}</strong></div>
      </div>
    </div>
  );
}

export function Compare({ loan, rate, years, format }: Props) {
  const [rateB, setRateB] = useState("9");
  const [yearsB, setYearsB] = useState("20");
  const b = { rate: Math.min(num(rateB), 30), years: Math.min(Math.max(Math.round(num(yearsB)), 1), 30) };
  const offers = [{ rate, years }, b].map((o) => {
    const emi = emiFor(loan, o.rate, o.years);
    return { ...o, emi, interest: emi * o.years * 12 - loan };
  });
  const diff = offers[1].interest - offers[0].interest;
  const ready = rateB !== "" && yearsB !== "";

  return (
    <div className="emi-tool">
      <h3>Compare two offers</h3>
      <p className="emi-tool-sub">Offer A uses the sliders above. Enter the other bank&apos;s terms as Offer B.</p>
      <div className="emi-tool-inputs">
        <Amount id="cmp-rate" label="Offer B rate (% a year)" value={rateB} onChange={setRateB} />
        <Amount id="cmp-years" label="Offer B tenure (years)" value={yearsB} onChange={setYearsB} />
      </div>
      {ready ? (
        <>
          <table className="emi-compare">
            <thead><tr><th /><th>Offer A</th><th>Offer B</th></tr></thead>
            <tbody>
              <tr><th>Rate · tenure</th>{offers.map((o, i) => <td key={i}>{o.rate.toFixed(2)}% · {o.years} yr</td>)}</tr>
              <tr><th>Monthly EMI</th>{offers.map((o, i) => <td key={i}>{format(o.emi)}</td>)}</tr>
              <tr><th>Total interest</th>{offers.map((o, i) => <td key={i}>{format(o.interest)}</td>)}</tr>
            </tbody>
          </table>
          <p className="emi-verdict" aria-live="polite">
            {Math.abs(diff) < 1
              ? "Both offers cost the same in interest."
              : `Offer ${diff > 0 ? "A" : "B"} costs ${format(Math.abs(diff))} less in interest.`}
          </p>
        </>
      ) : (
        <p className="emi-verdict">Enter a rate and tenure to compare.</p>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import PrefillLink from "@/components/ui/PrefillLink";
import { Compare, Prepayment } from "@/components/tenants/EmiTools";
import { emiFor, minDownPct } from "@/lib/emi";
import EmiChart, { yearlySplit } from "@/components/tenants/EmiChart";
import { Arrow } from "@/components/owners/icons";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** ₹85,00,000 reads more easily as "₹85 L" on a slider label. */
const short = (n: number) =>
  n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} Cr` : `₹${+(n / 1e5).toFixed(2)} L`;

type FieldProps = {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
};

function Field({ id, label, display, value, onChange, ...range }: FieldProps) {
  return (
    <div className="emi-field">
      <label htmlFor={id}>
        <span>{label}</span>
        <output>{display}</output>
      </label>
      <input id={id} type="range" value={value} aria-valuetext={display} onChange={(e) => onChange(Number(e.target.value))} {...range} />
    </div>
  );
}

export default function EmiCalculator() {
  const [price, setPrice] = useState(8_000_000);
  const [chosenDown, setDownPct] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const minDown = minDownPct(price);
  const downPct = Math.max(chosenDown, minDown);
  const down = (price * downPct) / 100;
  const loan = price - down;
  const emi = emiFor(loan, rate, years);
  const total = emi * years * 12;

  return (
    <div className="emi">
      <div className="emi-inputs">
        <Field id="emi-price" label="Home price" display={short(price)} min={2_000_000} max={50_000_000} step={500_000} value={price} onChange={setPrice} />
        <Field id="emi-down" label="Down payment" display={`${downPct}% · ${short(down)}`} min={minDown} max={80} step={5} value={downPct} onChange={setDownPct} />
        <Field id="emi-rate" label="Interest rate (yearly)" display={`${rate.toFixed(2)}%`} min={6} max={14} step={0.05} value={rate} onChange={setRate} />
        <Field id="emi-years" label="Loan tenure" display={`${years} years`} min={5} max={30} step={1} value={years} onChange={setYears} />
      </div>

      <div className="emi-result">
        <p className="emi-label">Monthly EMI</p>
        <p className="emi-number">{inr.format(emi)}</p>
        <dl>
          <div><dt>Loan amount</dt><dd>{inr.format(loan)}</dd></div>
          <div><dt>Total interest</dt><dd>{inr.format(total - loan)}</dd></div>
          <div><dt>Total repayment</dt><dd>{inr.format(total)}</dd></div>
        </dl>
        <PrefillLink
          className="op-cta"
          role="Buyer"
          interest="Buy a resale home"
          note={`Looking at a home around ${short(price)} with a loan of about ${short(loan)}. Please help with next steps.`}
        >
          Talk to us
          <span className="op-cta-arrow"><Arrow /></span>
        </PrefillLink>
        <p className="emi-note">
          An estimate only. Your rate and loan amount depend on the bank and your profile. Excludes stamp duty,
          registration and processing fees.
        </p>
      </div>

      <EmiChart data={yearlySplit(loan, rate, years, emi)} format={(n) => inr.format(n)} />
      <Prepayment loan={loan} rate={rate} years={years} format={(n) => inr.format(n)} />
      <Compare loan={loan} rate={rate} years={years} format={(n) => inr.format(n)} />
    </div>
  );
}

import { useState } from "react";
import "./App.css";

// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

function validate(amount, rate, tenure) {
  const errors = {};

  const loanAmount = Number(amount);
  const interestRate = Number(rate);
  const years = Number(tenure);

  if (amount.trim() === "" || !Number.isFinite(loanAmount) || loanAmount <= 0) {
    errors.amount = "Please enter a valid loan amount.";
  }

  if (
    rate.trim() === "" ||
    !Number.isFinite(interestRate) ||
    interestRate < 0
  ) {
    errors.rate = "Please enter a valid interest rate.";
  }

  if (tenure.trim() === "" || !Number.isInteger(years) || years <= 0) {
    errors.tenure = "Please enter a valid tenure in years.";
  }

  return errors;
}

function formatINR(value) {
  return value.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate(amount, rate, tenure);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setResult(null);
      return;
    }

    const principal = Number(amount);
    const months = Number(tenure) * 12;
    const emi = calculateEMI(principal, Number(rate), months);
    const totalPayment = emi * months;

    setResult({
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
    });
  }

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="amount">Loan Amount (₹)</label>
        <input
          id="amount"
          type="number"
          aria-invalid={!!errors.amount}
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setResult(null);
            setErrors((prev) => ({ ...prev, amount: "" }));
          }}
          placeholder="e.g. 500000"
        />
        {errors.amount && <p className="error">{errors.amount}</p>}

        <label htmlFor="rate">Interest Rate (% per year)</label>
        <input
          id="rate"
          type="number"
          step="0.01"
          aria-invalid={!!errors.rate}
          value={rate}
          onChange={(e) => {
            setRate(e.target.value);
            setResult(null);
            setErrors((prev) => ({ ...prev, rate: "" }));
          }}
          placeholder="e.g. 9.5"
        />
        {errors.rate && <p className="error">{errors.rate}</p>}

        <label htmlFor="tenure">Tenure (years)</label>
        <input
          id="tenure"
          type="number"
          aria-invalid={!!errors.tenure}
          value={tenure}
          onChange={(e) => {
            setTenure(e.target.value);
            setResult(null);
            setErrors((prev) => ({ ...prev, tenure: "" }));
          }}
          placeholder="e.g. 5"
        />
        {errors.tenure && <p className="error">{errors.tenure}</p>}

        <button type="submit">Calculate</button>
      </form>

      {result && (
        <div className="result">
          <p>
            Monthly EMI: <strong>{formatINR(result.emi)}</strong>
          </p>
          <p>
            Total Interest: <strong>{formatINR(result.totalInterest)}</strong>
          </p>
          <p>
            Total Payment: <strong>{formatINR(result.totalPayment)}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

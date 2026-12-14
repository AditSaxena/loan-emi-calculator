# Loan EMI Calculator

A simple React app that calculates the monthly EMI and the total interest on a loan.

## Run locally

```bash
npm install
npm run dev
```

## Features

- Inputs for loan amount, interest rate and tenure (in years)
- Input validation with an error message under each field
- Shows the monthly EMI, total interest and total payment in ₹
- Handles 0% interest loans
- Clears previous results when inputs are changed

## Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- P = loan amount
- r = monthly interest rate (annual rate ÷ 12 ÷ 100)
- n = tenure in months

If the interest rate is 0%, EMI = P ÷ n.

## Validation

- Loan amount: required and greater than 0
- Interest rate: required and 0% or greater
- Tenure: required and a whole number greater than 0

## Tech

React and Vite

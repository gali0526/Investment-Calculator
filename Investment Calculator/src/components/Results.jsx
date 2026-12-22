import { calculateInvestmentResults, formatter } from '../util/investment.js';

export default function Results({ userInput }) {
  const initialInvestment = +userInput.initialInvestment;
  const annualInvestment = +userInput.annualInvestment;

  const results = calculateInvestmentResults({
    initialInvestment,
    annualInvestment,
    expectedReturn: +userInput.expectedReturn,
    duration: +userInput.duration,
  });

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map((row) => {
          const investedCapital = initialInvestment + annualInvestment * row.year;
          const totalInterest = row.valueEndOfYear - investedCapital;

          return (
            <tr key={row.year}>
              <td className="center">{row.year}</td>
              <td>{formatter.format(row.valueEndOfYear)}</td>
              <td>{formatter.format(row.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(investedCapital)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
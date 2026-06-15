import { useMemo, useState } from 'react';
import './App.css';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);

const formatRate = (value) => `${value.toFixed(1)} cents/kWh`;

function App() {
  const [utilityRate, setUtilityRate] = useState(32);
  const [annualKwhUsed, setAnnualKwhUsed] = useState(10800);
  const [solarRate, setSolarRate] = useState(18);

  const results = useMemo(() => {
    const annualUtilityCost = annualKwhUsed * (utilityRate / 100);
    const annualSolarCost = annualKwhUsed * (solarRate / 100);
    const annualSavings = annualUtilityCost - annualSolarCost;
    const monthlyUtilityCost = annualUtilityCost / 12;
    const monthlySolarCost = annualSolarCost / 12;
    const monthlySavings = annualSavings / 12;
    const percentSaved = annualUtilityCost > 0 ? (annualSavings / annualUtilityCost) * 100 : 0;

    return {
      annualSavings,
      annualSolarCost,
      annualUtilityCost,
      monthlySolarCost,
      monthlySavings,
      monthlyUtilityCost,
      percentSaved,
    };
  }, [annualKwhUsed, solarRate, utilityRate]);

  const savingsIsPositive = results.annualSavings >= 0;

  return (
    <main className="app-shell">
      <div className="star-field" aria-hidden="true" />
      <section className="hero-panel" aria-labelledby="app-title">
        <div className="hero-copy">
          <p className="eyebrow">Orbital energy calculator</p>
          <h1 id="app-title">Solar Savings Mission Control</h1>
          <p className="intro">
            Enter your total annual kWh usage, compare your current utility rate
            against an editable solar price per kWh, and see the yearly savings instantly.
          </p>
        </div>

        <div className="planet-orbit" aria-hidden="true">
          <span className="sun-core" />
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="moon-dot" />
        </div>
      </section>

      <section className="calculator-grid" aria-label="Solar savings calculator">
        <form className="control-panel">
          <label className="field-control">
            <span>Utility rate</span>
            <input
              aria-describedby="utility-rate-help"
              min="0"
              onChange={(event) => setUtilityRate(Number(event.target.value))}
              step="0.1"
              type="number"
              value={utilityRate}
            />
            <small id="utility-rate-help">Cents per kWh from your utility company</small>
          </label>

          <label className="field-control">
            <span>Annual kWh used</span>
            <input
              aria-describedby="annual-kwh-used-help"
              min="0"
              onChange={(event) => setAnnualKwhUsed(Number(event.target.value))}
              step="1"
              type="number"
              value={annualKwhUsed}
            />
            <small id="annual-kwh-used-help">Total kilowatt-hours used across the year</small>
          </label>

          <label className="field-control solar-input">
            <span>Solar rate</span>
            <input
              aria-describedby="solar-rate-help"
              min="0"
              onChange={(event) => setSolarRate(Number(event.target.value))}
              step="0.1"
              type="number"
              value={solarRate}
            />
            <small id="solar-rate-help">Editable solar price in cents per kWh</small>
          </label>
        </form>

        <section className="results-panel" aria-live="polite">
          <div>
            <p className="panel-label">Projected annual savings</p>
            <p className={savingsIsPositive ? 'savings-total' : 'savings-total warning'}>
              {formatCurrency(results.annualSavings)}
            </p>
          </div>

          <div className="comparison-cards" aria-label="Annual side by side cost comparison">
            <article className="comparison-card utility-card">
              <span className="card-kicker">Utility</span>
              <strong>{formatCurrency(results.annualUtilityCost)}</strong>
              <p>per year at {formatRate(utilityRate)}</p>
              <div className="mini-stat">
                <span>Monthly average</span>
                <b>{formatCurrency(results.monthlyUtilityCost)}</b>
              </div>
            </article>

            <article className="comparison-card solar-card">
              <span className="card-kicker">Solar</span>
              <strong>{formatCurrency(results.annualSolarCost)}</strong>
              <p>per year at {formatRate(solarRate)}</p>
              <div className="mini-stat">
                <span>Monthly average</span>
                <b>{formatCurrency(results.monthlySolarCost)}</b>
              </div>
            </article>
          </div>

          <div className="comparison-bars" aria-label="Annual cost comparison bars">
            <div className="bar-track">
              <span className="bar utility-bar" style={{ width: '100%' }} />
            </div>
            <div className="bar-track">
              <span
                className="bar solar-bar"
                style={{
                  width: `${Math.min(
                    100,
                    results.annualUtilityCost > 0
                      ? (results.annualSolarCost / results.annualUtilityCost) * 100
                      : 0,
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="stats-grid">
            <article>
              <span>Monthly savings</span>
              <strong>{formatCurrency(results.monthlySavings)}</strong>
            </article>
            <article>
              <span>Rate difference</span>
              <strong>{formatRate(utilityRate - solarRate)}</strong>
            </article>
            <article>
              <span>Bill reduction</span>
              <strong>{Math.max(0, results.percentSaved).toFixed(1)}%</strong>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;

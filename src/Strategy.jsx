function Strategy() {
  const rows = [
    ["Starting Equity (Jul 2018)", "$100,000.00"],
    ["Equity (Jul 2023)", "$771,001.67"],
    ["Net Profit", "$671,001.67"],
    ["Winning Trades", "337"],
    ["Losing Trades", "302"],
    ["Average Win", "$4,324.02"],
    ["Average Loss", "-$2,603.29"],
    ["Profit Factor", "1.66"],
    ["Win Rate", "52.7%"],
  ];

  const edgeCards = [
    {
      title: "Over 24,000 Data Sets",
      text: "Automated data screening combined with analyst review. Every setup is vetted against thousands of historical data points before we send an alert.",
    },
    {
      title: "Risk Management as Key to Profitability",
      text: "Position sizing + stop loss = profit factor over 1.66. Most traders focus on finding winners. We focus on surviving losers.",
    },
    {
      title: "Profit Target Calculation",
      text: "Fibonacci extensions, two-part sell strategy, and data-driven exit points. We never guess when to sell — the system tells us.",
    },
  ];

  const steps = [
    ["01", "Initial Consolidation Period", "We screen stocks undergoing consolidation relative to their market cap. This identifies stocks building energy before a major move."],
    ["02", "Heavy Trading Volume", "We identify periods of heavy volume at a defined percentage above the normal trading range. Volume precedes price."],
    ["03", "Break Out", "The stock breaks out of its consolidation range during the heavy volume period. This confirms institutional buying or selling."],
    ["04", "Daily Close Out of Range", "Our entry signal: the stock closes the trading day above or below the defined high-volume range. Confirmation before entry."],
    ["05", "History Analysis", "Technical and macro indicators confirm the setup. We analyze the full picture before committing to a position."],
    ["06", "Exit Strategy", "Profit target calculation using Fibonacci extensions, a two-part sell strategy, and strict stop loss management."],
  ];

  const formula = [
    "Proven Process",
    "Profit Target Calculation & Risk Management",
    "History of Profitability (53% win rate)",
    "Clear Signal in a Noisy Market",
  ];

  return (
    <div className="strategy-page">
      <section className="strategy-hero-pro">
        <div>
          <p className="label">TRADING STRATEGY</p>
          <h1>Our Trading Strategy — Simplified</h1>
          <p className="para">
            Hey! I'm Tyler — options expert and senior trader at PatienceAuto Trading.
            I've been trading options for over 12 years, and I built this system to give every retail trader a real edge.
          </p>
        </div>

        <div className="strategy-founder-card">
          <div className="strategy-avatar">TC</div>
          <div>
            <h3>Tyler Corvin</h3>
            <p>FOUNDER & SENIOR TRADER</p>
            <span>12+ years options trading · $671K documented profit</span>
          </div>
        </div>
      </section>

      <section className="strategy-results-pro">
        <p className="label">TRANSPARENT RESULTS</p>
        <h2>Don't just take my word for it — look at our results.</h2>

        <div className="strategy-results-grid">
          <div className="strategy-table">
            {rows.map(([name, value], i) => (
              <div className="strategy-row" key={i}>
                <span>{name}</span>
                <b className={value.startsWith("-") ? "red" : ""}>{value}</b>
              </div>
            ))}
          </div>

          <div className="strategy-chart-card">
            <p>PORTFOLIO GROWTH VS S&P 500</p>
            <div className="chart-lines">
              <div className="gold-line"></div>
              <div className="gray-line"></div>
            </div>
            <div className="chart-legend">
              <span><i className="gold-dot"></i> PatienceAuto</span>
              <span><i className="gray-dot"></i> S&P 500</span>
            </div>
          </div>
        </div>
      </section>

      <section className="strategy-edge-pro center-text">
        <p className="label">OUR EDGE</p>
        <h2>What Makes Us Different</h2>

        <div className="strategy-edge-grid">
          {edgeCards.map((card, i) => (
            <div className="strategy-edge-card" key={i}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="strategy-return center-text">
        <h1>474%</h1>
        <h2>Absolute Return</h2>
        <p>
          We beat the market consistently — 474% vs 25% absolute return for the S&P 500 over the same period.
        </p>
      </section>

      <section className="strategy-method-pro">
        <p className="label center-label">METHODOLOGY</p>
        <h2>Our Methodology: Simplified in 6 Steps</h2>

        <div className="method-list">
          {steps.map(([num, title, text], i) => (
            <div className="method-item" key={i}>
              <div className="method-num">{num}</div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="strategy-formula center-text">
        <p className="label">THE FORMULA</p>
        <h2>Introducing the Volume Confirmation Formula</h2>

        <div className="formula-grid">
          {formula.map((item, i) => (
            <div className="formula-card" key={i}>
              <div className="formula-icon">⌁</div>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="strategy-cta center-text">
        <h2>Ready to trade with our proven methodology?</h2>
        <p>Join 11,450+ members and start trading with a real edge.</p>
        <button className="gold-btn">GET STARTED</button>
      </section>
    </div>
  );
}

export default Strategy;
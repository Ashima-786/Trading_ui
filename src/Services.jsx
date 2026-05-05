function Services() {
  const wins = [
    ["TSL", "+171", "+51.21"],
    ["WM", "+103", "+20.75"],
    ["AAP", "+233", "+26.50"],
    ["M", "+143", "+10.25"],
    ["WB", "+116", "+20.98"],
    ["TWT", "+327", "+20.70"],
  ];

  const stocks = [
    ["TSLA", "$248.40", "$310.20", "+24.9%", "18 days"],
    ["GNRC", "$350.89", "$412.10", "+17.4%", "12 days"],
    ["KHC", "$38.20", "$43.04", "+12.7%", "9 days"],
    ["WMT", "$143.50", "$163.20", "+13.7%", "22 days"],
    ["NVDA", "$380.00", "$495.00", "+30.3%", "28 days"],
  ];

  return (
    <div className="services-page">
      <div className="service-strip">SERVICES / LANDING</div>

      <section className="services-hero center-text">
        <p className="label">SERVICES</p>
        <h1>Our Trading Services</h1>
        <p className="para">
          Professional-grade alerts for options, futures, and stocks — tailored for every market condition.
        </p>
      </section>

      <section className="services-section">
        <div className="service-main-grid">
          <div className="service-card-big">
            <span className="badge-mini">Most Popular</span>
            <h3>Options</h3>
            <p>Real-time options alerts targeting 10–25% gains per trade, powered by our Volume Confirmation Formula.</p>
            <a>Learn more →</a>
          </div>

          <div className="service-card-big">
            <h3>Futures</h3>
            <p>Trade the markets around the clock with futures alerts — commodities, indices, and more.</p>
            <a>Learn more →</a>
          </div>

          <div className="service-card-big">
            <h3>Stocks</h3>
            <p>Swing trade alerts on common stocks — clear buy and sell signals, no guesswork required.</p>
            <a>Learn more →</a>
          </div>
        </div>
      </section>

      <section className="service-cta center-text">
        <h2>Ready to get started?</h2>
        <p>All plans include all three services — options, futures, and stocks.</p>
        <div className="btns center-ready">
          <button className="gold-btn">VIEW PRICING</button>
          <button className="outline-btn">SEE FULL TRACK RECORD</button>
        </div>
      </section>

      <div className="service-strip">SERVICES / OPTIONS</div>

      <section className="service-title center-text">
        <p className="label">OPTIONS ALERTS</p>
        <h2>Options Trading Alerts</h2>
        <p className="para">
          Real-time options alerts targeting 10–25% gains per trade, powered by our Volume Confirmation Formula.
        </p>
      </section>

      <section className="service-two-col">
        <div>
          <p className="label">HOW IT WORKS</p>
          <h2>How Options Alerts Work</h2>
          <p>
            We use calls and puts depending on market direction. Every alert includes the ticker,
            option type, strike price, expiration date, and position size.
          </p>

          <div className="terminal-box">
            <p><b>● LIVE ALERT</b></p>
            <p><span>BUY ALERT · OXY Nov19 $29 Call</span></p>
            <p>Entry: $4.75 · Full Size</p>
            <p>Strategy: Volume Breakout</p>
            <hr />
            <p>SELL ALERT · F Oct15 $12</p>
            <p>Exit: $4.15 · Nice win overall!</p>
          </div>
        </div>

        <div>
          <p className="label">ALERT DELIVERY</p>
          <h2>Delivered In Real-Time</h2>

          <div className="service-pill">● Telegram</div>
          <div className="service-pill">● SMS Text Message</div>
          <div className="service-pill">● Email</div>

          <p className="muted">
            Alerts sent in real-time during US trading hours. Most alerts are actionable within 15–30 minutes.
          </p>
        </div>
      </section>

      <section className="services-section">
        <p className="label">PERFORMANCE</p>
        <h2>Recent Options Wins</h2>

        <div className="wins-row">
          {wins.map((w, i) => (
            <div className="win-box" key={i}>
              <small>{w[0]}</small>
              <h3>{w[1]}</h3>
              <p>{w[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="service-cta center-text">
        <h2>Ready to get started?</h2>
        <p>All plans include all three services — options, futures, and stocks.</p>
        <div className="btns center-ready">
          <button className="gold-btn">VIEW PRICING</button>
          <button className="outline-btn">SEE FULL TRACK RECORD</button>
        </div>
      </section>

      <div className="service-strip">SERVICES / FUTURES</div>

      <section className="service-title center-text">
        <p className="label">FUTURES ALERTS</p>
        <h2>Futures Trading Alerts</h2>
        <p className="para">
          Trade the markets around the clock with our futures alert system — commodities, indices, and more.
        </p>
      </section>

      <section className="service-two-col">
        <div>
          <p className="label">FUNDAMENTALS</p>
          <h2>What Are Futures?</h2>
          <p>
            Futures contracts are agreements to buy or sell an asset at a predetermined price at a future date.
          </p>

          <div className="terminal-box">
            <p><b>● LIVE ALERT</b></p>
            <p><span>BUY ALERT · ES Dec $4,520</span></p>
            <p>Entry: $4,518.50 · Full Size</p>
            <p>Stop: $4,490 · Target: $4,580</p>
            <hr />
            <p>SELL ALERT · NQ Dec @ 15120</p>
            <p>Exit: $15,892 · Profit: +$1,248</p>
          </div>
        </div>

        <div>
          <p className="label">OUR APPROACH</p>
          <h2>How We Trade Futures</h2>

          <div className="stack-card"><b>Trend-Following System</b><p>Ride macro trends with defined entries and exits.</p></div>
          <div className="stack-card"><b>Risk-Controlled Position Sizing</b><p>Every futures trade has a defined dollar risk.</p></div>
          <div className="stack-card"><b>Real-Time Entry & Exit Alerts</b><p>Alerts include contract, price, stop loss, and target.</p></div>
        </div>
      </section>

      <section className="service-cta center-text">
        <h2>Ready to get started?</h2>
        <p>All plans include all three services — options, futures, and stocks.</p>
        <div className="btns center-ready">
          <button className="gold-btn">VIEW PRICING</button>
          <button className="outline-btn">SEE FULL TRACK RECORD</button>
        </div>
      </section>

      <div className="service-strip">SERVICES / STOCKS</div>

      <section className="service-title center-text">
        <p className="label">STOCK ALERTS</p>
        <h2>Stock Trading Alerts</h2>
        <p className="para">
          Swing trade alerts on common stocks — clear buy and sell signals, no guesswork required.
        </p>
      </section>

      <section className="service-two-col">
        <div>
          <p className="label">HOW IT WORKS</p>
          <h2>Stock Alert Format</h2>
          <p>
            We trade stocks when options are too expensive, have low liquidity,
            or when the underlying move is best captured directly in shares.
          </p>

          <div className="terminal-box">
            <p><b>● LIVE ALERT</b></p>
            <p><span>BUY ALERT · GNRC Stock</span></p>
            <p>Entry: $350.89 · Full Size</p>
            <p>Stop: $330 · Swing trade</p>
            <hr />
            <p>SELL ALERT · KHC Stock</p>
            <p>Exit: $43.04 · Nice win overall.</p>
          </div>
        </div>

        <div>
          <p className="label">STRATEGY</p>
          <h2>Three Pillars of Stock Trading</h2>

          <div className="stack-card"><b>Volume Breakout Detection</b><p>Identify breakouts with institutional backing.</p></div>
          <div className="stack-card"><b>Swing Trading Method</b><p>Multi-day holds that capture directional moves.</p></div>
          <div className="stack-card"><b>Risk-First Approach</b><p>Exit quickly when a stock does not behave as expected.</p></div>
        </div>
      </section>

      <section className="services-section">
        <p className="label">RECENT STOCK TRADES</p>

        <table>
          <thead>
            <tr>
              <th>Ticker</th>
              <th>Entry</th>
              <th>Exit</th>
              <th>% Return</th>
              <th>Holding Period</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((s, i) => (
              <tr key={i}>
                <td>{s[0]}</td>
                <td>{s[1]}</td>
                <td>{s[2]}</td>
                <td className="green">{s[3]}</td>
                <td>{s[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="service-cta center-text">
        <h2>Ready to get started?</h2>
        <p>All plans include all three services — options, futures, and stocks.</p>
        <div className="btns center-ready">
          <button className="gold-btn">VIEW PRICING</button>
          <button className="outline-btn">SEE FULL TRACK RECORD</button>
        </div>
      </section>
    </div>
  );
}

export default Services;
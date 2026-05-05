function Home() {
  return (
    <>
      {/* HERO */}
      <section className="home-hero">
        <p className="label">THE #1 TRADING ALERT SERVICE</p>
        <h1>
          Have you ever bought or sold<br />
          trades at the wrong time and<br />
          lost money?
        </h1>

        <p className="para">
          Not confident when the right time is? Experience fewer losing trades
          and get started with the #1 trading alert service.
        </p>

        <div className="btns">
          <button className="gold-btn">Get Started</button>
          <button className="outline-btn">View Results</button>
        </div>

        <div className="hero-stats">
          <div><h3>20.5k</h3><p>Followers</p></div>
          <div><h3>11,450+</h3><p>Members</p></div>
          <div><h3>474%</h3><p>Return</p></div>
        </div>
      </section>

      {/* PERFORMANCE */}
      <section className="section">
        <p className="label">PERFORMANCE</p>
        <h2>Beat The S&P — IRR of 141%</h2>

        <div className="hero-stats">
          <div><h3>337</h3><p>Winning Trades</p></div>
          <div><h3>$4,324</h3><p>Avg Win</p></div>
          <div><h3>1.66</h3><p>Profit Factor</p></div>
        </div>
      </section>

      {/* TABLE */}
      <section className="section">
        <p className="label">TRACK RECORD</p>
        <h2>Our Options Signals Results</h2>

        <table>
          <thead>
            <tr>
              <th>Ticker</th>
              <th>Price</th>
              <th>% Gain</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>TSLA</td><td>$248</td><td className="green">+36%</td></tr>
            <tr><td>AAPL</td><td>$188</td><td className="green">+28%</td></tr>
            <tr><td>NVDA</td><td>$495</td><td className="green">+61%</td></tr>
          </tbody>
        </table>
      </section>

      {/* APPROACH */}
      <section className="section center-text">
        <p className="label">OUR APPROACH</p>
        <h2>Experience a Different Approach</h2>

        <div className="services-grid">
          <div className="card">
            <h3>Risk Management</h3>
            <p>Minimize losses and maximize gains.</p>
          </div>

          <div className="card">
            <h3>Proven Strategy</h3>
            <p>Works in bull and bear markets.</p>
          </div>

          <div className="card">
            <h3>Real-Time Alerts</h3>
            <p>Instant alerts via Telegram & SMS.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <p className="label center-text">SOCIAL PROOF</p>
        <h2>What Members Are Saying</h2>

        <div className="test-grid">
          {[
            "I’ve made huge profits since joining",
            "Very accurate alerts",
            "Best trading service ever",
            "Consistent profits every month",
          ].map((text, i) => (
            <div className="test-card" key={i}>
              <b>User {i + 1}</b>
              <p>★★★★★</p>
              <em>"{text}"</em>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="section center-text">
        <p className="label">PRICING</p>
        <h2>Start Making Better Trades Today</h2>

        <div className="services-grid">
          <div className="card">
            <h3>Monthly</h3>
            <h2>$14</h2>
            <button className="gold-btn">Subscribe</button>
          </div>

          <div className="card">
            <h3>Annual</h3>
            <h2>$78</h2>
            <button className="gold-btn">Subscribe</button>
          </div>

          <div className="card">
            <h3>Quarterly</h3>
            <h2>$35</h2>
            <button className="gold-btn">Subscribe</button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <p className="label center-text">FAQ</p>
        <h2>Get Answers To Your Questions</h2>

        {[
          "How does it work?",
          "What alerts look like?",
          "How many trades?",
        ].map((q, i) => (
          <div className="faq-row" key={i}>
            <b>{q}</b>
            <span>+</span>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="home-cta">
        <h2>Grow Your Portfolio With Consistent Wins</h2>
        <button className="gold-btn">Sign Up Today</button>
      </section>
    </>
  );
}

export default Home;
function CopyTrading() {
  return (
    <div className="copy-page">

      {/* HERO */}
      <section className="copy-hero">
        <p className="copy-label">01 / COPY TRADING</p>

        <h1>
          Follow the traders with published track records <br />
          <span className="gold">Direct in your brokerage</span>
        </h1>

        <p className="copy-sub">
          Copy Trading mirrors a vetted pilot’s trades into your own linked brokerage.
          Every position posts to your trade journal automatically.
          The leaderboard is public and verified.
        </p>

        <div className="copy-btns">
          <button className="gold-btn">Start mirroring pilots →</button>
          <button className="outline-btn">See the full platform</button>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="copy-dashboard">
        <div className="dashboard-box">
          <p>📊 Trading Dashboard Preview</p>
        </div>
      </section>

      {/* LEADERBOARD */}
      <section className="copy-section">
        <p className="copy-label">02 / LEADERBOARD</p>

        <h2>
          Every pilot, <span className="gold">verified.</span>
        </h2>

        <table className="leaderboard">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Pilot</th>
              <th>Style</th>
              <th>Win Rate</th>
              <th>90-Day P&L</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="gold">01</td>
              <td>@vega_runner</td>
              <td>Swing · options</td>
              <td>73%</td>
              <td className="gold">+$84.2k</td>
            </tr>

            <tr>
              <td className="gold">02</td>
              <td>@spy_scalper</td>
              <td>ODTE · intraday</td>
              <td>68%</td>
              <td className="gold">+$61.4k</td>
            </tr>

            <tr>
              <td className="gold">03</td>
              <td>@gex_reader</td>
              <td>Dealer levels</td>
              <td>71%</td>
              <td className="gold">+$52.9k</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* FEATURES */}
      <section className="copy-features">
        <p className="copy-label">03 / CAPABILITIES</p>

        <h2>What it does.</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Broker-linked execution</h3>
            <p>Automatically copy trades directly into your brokerage account.</p>
          </div>

          <div className="feature-card">
            <h3>Verified leaderboard</h3>
            <p>All performance is real — no fake screenshots or claims.</p>
          </div>

          <div className="feature-card">
            <h3>Multi-pilot support</h3>
            <p>Follow one or multiple traders depending on your plan.</p>
          </div>

          <div className="feature-card">
            <h3>Risk controls</h3>
            <p>Set stop loss, max risk, and control your exposure.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="copy-cta">
        <h2>
          Start mirroring <span className="gold">verified pilots</span> today.
        </h2>

        <p>$199/month · Cancel anytime</p>

        <div className="copy-btns">
          <button className="gold-btn">Start mirroring pilots →</button>
          <button className="outline-btn">View all plans</button>
        </div>
      </section>

    </div>
  );
}

export default CopyTrading;
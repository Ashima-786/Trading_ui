function Testimonials() {
  const testimonials = [
    ["Lindy & Gabriel", "I’ve not only recouped my losses but am now $53,000 in the green. This service changed our financial future entirely."],
    ["Michael K.", "I’m at $19,298 in profits since joining just 2 months ago. The alerts are clear and timely."],
    ["John R.", "150% returns on my first three options trades following Tyler’s alerts."],
    ["Robert B.", "I’ve been profitable for all three months I’ve been a member."],
    ["Andrew T.", "Simple, clear alerts and a strategy that actually makes sense."],
    ["David M.", "Tyler’s approach to risk management changed how I trade."],
    ["Sahil M.", "The most consistent success I’ve ever had trading."],
    ["Jack P.", "I spend maybe 20 minutes per day acting on alerts."],
    ["Priya S.", "The weekly reports and watchlists are gold."],
    ["Clayton J.", "Up 40k in just a few months. Best financial decision I’ve made this year."],
    ["Diego S.", "Documented results and honest communication are refreshing."],
    ["Jeff T.", "The compounding gains are real."],
  ];

  const portfolioCards = [
    ["+$943.70", "Last 5D P&L", "Individual Cash"],
    ["+$1,232.16", "Portfolio Growth", "Managed Account"],
    ["+$8,186.80", "Options Profit", "4chase5"],
    ["+$5,812.12", "Monday gains", "b_ri_hi"],
    ["+$2,310.00", "Today’s return", "MoneymanG"],
    ["+$9,030.12", "Trade win", "CP2355"],
    ["+$14,016.41", "Crazy pump day", "CP2355"],
    ["+$970.00", "Total P&L", "404 Update"],
    ["+$4,278.11", "Success story", "Jacob"],
  ];

  return (
    <div className="testimonials-page">
      <section className="testimonials-hero center-text">
        <p className="label">MEMBER STORIES</p>
        <h1>What Our Members Are Saying</h1>
        <p className="para">
          Five years in, trusted by over 11,450 successful traders from around the world.
        </p>
      </section>

      <section className="test-stats">
        <div><h2>11,450+</h2><p>Members Worldwide</p></div>
        <div><h2>$671,001</h2><p>Net Profit</p></div>
        <div><h2>337</h2><p>Winning Trades</p></div>
        <div><h2 className="gold">4.84★</h2><p>Overall Rating</p></div>
      </section>

      <section className="testimonials-section">
        <div className="test-grid">
          {testimonials.map((item, i) => (
            <div className="test-card" key={i}>
              <div className="test-head">
                <div className="avatar">{item[0][0]}</div>
                <div>
                  <b>{item[0]}</b>
                  <p className="stars">★★★★★</p>
                </div>
                <small>Jan 6 2024</small>
              </div>
              <p className="test-text">"{item[1]}"</p>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-proof">
        <h2>
          Multiple Stock Options Traded & More <br />
          <span>Portfolio</span>
        </h2>

        <div className="portfolio-masonry">
          {portfolioCards.map((card, i) => (
            <div className={`portfolio-card proof-${i + 1}`} key={i}>
              <div className="proof-top">
                <div className="proof-avatar">{card[2][0]}</div>
                <div>
                  <b>{card[2]}</b>
                  <p>{card[1]}</p>
                </div>
              </div>

              <div className="proof-amount">{card[0]}</div>
              <div className="proof-chart"></div>
              <div className="proof-footer">🔥 {i + 2} &nbsp; 🙂</div>
            </div>
          ))}
        </div>
      </section>

      <section className="test-cta center-text">
        <h2>Join Thousands of Profitable Traders</h2>
        <p>Your success story could be next.</p>
        <button className="gold-btn">Get Started Today</button>
      </section>
    </div>
  );
}

export default Testimonials;
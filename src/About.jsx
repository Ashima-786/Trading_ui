function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-left">
          <p className="label">ABOUT US</p>

          <h1>
            We are a team of <br />
            Professional Traders, <br />
            Mentors and Money <br />
            Managers.
          </h1>

          <p className="para">
            Instantly reduce losing trades and get started with the #1 trading alert service on the planet.
          </p>

          <button className="gold-btn">GET STARTED</button>
        </div>

        <div className="about-card-big">
          <div className="circle">TC</div>
          <p className="small">FOUNDER & LEAD TRADER</p>
          <h3>Tyler Corvin</h3>
        </div>
      </section>


      {/* STORY */}
      <section className="about-story">
        <div className="about-story-left">
          <div className="about-card-small">
            <div className="circle">TC</div>
            <h3>Tyler</h3>
            <p className="small">Founder</p>

            <div className="stats">
              <div>
                <b>12</b>
                <p>Years Trading</p>
              </div>
              <div>
                <b>$671k</b>
                <p>Profit</p>
              </div>
              <div>
                <b>52.7%</b>
                <p>Win Rate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-story-right">
          <p className="label">OUR STORY</p>

          <h2>
            We are passionate about trading in the stock market
          </h2>

          <p className="para">
            My name is Tyler Corvin, and I am an investment professional passionate about trading.
            I research my investments obsessively, confident that the more I learn, the better I do.
          </p>

          <p className="para">
            I started my career as a teacher, which gave me a deep appreciation for structured communication.
          </p>

          <p className="para">
            After years of refining strategies, I achieved consistent results and launched this platform
            to help other traders succeed.
          </p>
        </div>
      </section>


      {/* FEATURES */}
      <section className="about-features center-text">
        <p className="label">EVERYTHING INCLUDED</p>
        <h2>Everything a trader needs, all in one place</h2>

        <div className="feature-grid">

          <div className="feature-box">
            <h3>Reduce Losing Trades</h3>
            <p>Filter out low probability setups.</p>
          </div>

          <div className="feature-box">
            <h3>Risk Management</h3>
            <p>Every trade is validated before execution.</p>
          </div>

          <div className="feature-box">
            <h3>High Profit Alerts</h3>
            <p>Focus on high reward setups.</p>
          </div>

          <div className="feature-box">
            <h3>Beat Market Returns</h3>
            <p>Consistently outperform benchmarks.</p>
          </div>

          <div className="feature-box">
            <h3>All Market Strategies</h3>
            <p>Works in bull and bear markets.</p>
          </div>

          <div className="feature-box">
            <h3>Education</h3>
            <p>Courses and trading resources included.</p>
          </div>

          <div className="feature-box">
            <h3>Portfolio Tracker</h3>
            <p>Track P&L and open trades live.</p>
          </div>

          <div className="feature-box">
            <h3>Research Tools</h3>
            <p>Find opportunities faster.</p>
          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="about-cta center-text">
        <h2>Ready to trade with confidence?</h2>
        <p>Join over 11,450 traders today.</p>
        <button className="gold-btn">GET STARTED TODAY</button>
      </section>

    </div>
  );
}

export default About;
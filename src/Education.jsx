function Education() {
  return (
    <div className="education-page">

      {/* HERO */}
      <section className="edu-hero center-text">
        <p className="label">RESEARCH ACADEMY</p>
        <h1>
          Master the Markets with Our <br />
          Research Academy
        </h1>
        <p className="para">
          Comprehensive educational resources for beginner to advanced traders — options, futures, and stocks.
        </p>
      </section>


      {/* COURSES */}
      <section className="edu-section">
        <p className="label">COURSES</p>
        <h2>Trading Education Library</h2>

        <div className="edu-grid">

          <div className="edu-card">
            <span className="tag">BEGINNER</span>
            <h3>Beginner’s Guide to Options Trading</h3>
            <p>Calls, puts, strike price and basics.</p>
            <button className="outline-btn">View Course →</button>
          </div>

          <div className="edu-card">
            <span className="tag">ADVANCED</span>
            <h3>Advanced Options Strategies</h3>
            <p>Iron condors, spreads, straddles.</p>
            <button className="outline-btn">View Course →</button>
          </div>

          <div className="edu-card">
            <span className="tag">INTERMEDIATE</span>
            <h3>Futures Trading Fundamentals</h3>
            <p>Leverage, commodities, index futures.</p>
            <button className="outline-btn">View Course →</button>
          </div>

          <div className="edu-card">
            <span className="tag">INTERMEDIATE</span>
            <h3>Stocks & Swing Trading</h3>
            <p>Chart patterns and breakout trading.</p>
            <button className="outline-btn">View Course →</button>
          </div>

        </div>
      </section>


      {/* MEMBER RESOURCES */}
      <section className="edu-section center-text">
        <p className="label">MEMBER RESOURCES</p>
        <h2>Exclusive Member Resources</h2>

        <div className="edu-grid">

          <div className="edu-card">
            <span className="tag">PDF</span>
            <h3>42-Page Chart Patterns Cheat Sheet</h3>
            <button className="gold-btn">ACCESS NOW</button>
          </div>

          <div className="edu-card">
            <span className="tag">PDF</span>
            <h3>Beginner Options Course</h3>
            <button className="gold-btn">ACCESS NOW</button>
          </div>

          <div className="edu-card">
            <span className="tag">PDF</span>
            <h3>Advanced Options Course</h3>
            <button className="gold-btn">ACCESS NOW</button>
          </div>

        </div>
      </section>


      {/* VIDEO LIBRARY */}
      <section className="edu-section">
        <p className="label">VIDEO LIBRARY</p>
        <h2>Video Learning Library</h2>

        <div className="video-grid">

          {[
            "How to Read a Stock Chart",
            "Understanding Options Greeks",
            "Volume Confirmation Explained",
            "Manage Risk Like a Pro",
            "Live Trade Walkthrough",
            "Setup Telegram Alerts"
          ].map((title, i) => (
            <div className="video-card" key={i}>
              <div className="play">▶</div>
              <p>{title}</p>
            </div>
          ))}

        </div>
      </section>


      {/* CTA */}
      <section className="edu-cta center-text">
        <h2>Access the Full Education Library</h2>
        <p>Become a member to unlock all courses and resources.</p>
        <button className="gold-btn">JOIN TODAY</button>
      </section>

    </div>
  );
}

export default Education;
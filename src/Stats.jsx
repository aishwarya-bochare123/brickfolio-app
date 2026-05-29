import buyer from "./assets/buyer.png";
import ratings from "./assets/ratings.png";
import expert from "./assets/expert.png";

function Stats() {
  return (

    <section className="stats-section">

      {/* LEFT CONTENT */}

      <div className="stats-left">

        <h2>
          Numbers that speak
          <br />
          for themselves
        </h2>

      </div>

      {/* RIGHT CARDS */}

      <div className="stats-right">

        {/* CARD 1 */}

        <div className="stat-card">

          <img src={buyer} alt="buyers" />

          <h3>718,000+</h3>

          <p>
            Happy Home
            <br />
            Buyers
          </p>

        </div>

        {/* CARD 2 */}

        <div className="stat-card">

          <img src={ratings} alt="ratings" />

          <h3>4.7/5</h3>

          <p>
            Avg Ratings
          </p>

        </div>

        {/* CARD 3 */}

        <div className="stat-card">

          <img src={expert} alt="expert" />

          <h3>100+</h3>

          <p>
            Property Expert
          </p>

        </div>

      </div>

    </section>

  );
}

export default Stats;
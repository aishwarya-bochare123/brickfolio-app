import deal from "./assets/deal.jpg";

function Features() {
  return (

    <section className="features-section">

      {/* LEFT SIDE */}

      <div className="features-left">

        <h2 className="features-heading">
          What You’ll Get for ₹99
        </h2>

        <div className="feature-item">
          <div className="circle"></div>

          <p>
            A personalised consultation to simplify the
            home-buying process.
          </p>
        </div>

        <div className="feature-item">
          <div className="circle"></div>

          <p>
            Guidance on taxes, fees, and hidden costs.
          </p>
        </div>

        <div className="feature-item">
          <div className="circle"></div>

          <p>
            A clear understanding of loan options
            and financing plans.
          </p>
        </div>

        <div className="feature-item">
          <div className="circle"></div>

          <p>
            Market analysis to help you assess
            property value.
          </p>
        </div>

        <div className="feature-item">
          <div className="circle"></div>

          <p>
            Answers to any specific questions you have
            about your home-buying journey.
          </p>
        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="features-right">

        <img src={deal} alt="deal" />

      </div>

    </section>

  );
}

export default Features;
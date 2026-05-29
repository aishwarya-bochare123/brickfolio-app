import image from "./assets/image.jpeg";

function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <h1 className="hero-heading">
          Tired of Confusing{" "}
          <span className="orange-text">
            Home-Buying
            <br />
            Processes?
          </span>{" "}
          Taxes, Fees, & Hidden
          <br />
          Costs Holding You Back?
        </h1>

        <p className="hero-description">
          In this consultation,{" "}
          <span>Gain Expert Guidance</span> to make informed{" "}
          <span>Home Buying Decisions</span>, avoid hidden costs,
          and <span>Buy Confidently.</span>
        </p>

        <button className="hero-btn">
          Book Now for ₹99
        </button>

      </div>

      <div className="hero-image-wrapper">

        <div className="circle-1"></div>
        <div className="circle-2"></div>

        <img src={image} alt="hero" />

      </div>

    </section>
  );
}

export default Hero;
import icon1 from "./assets/icon1.png"
import icon2 from "./assets/icon2.png"
import icon3 from "./assets/icon3.png"
import icon4 from "./assets/icon4.png"
function Challenges() {

  const challengesData = [
    {
      id: "1",
      icon: icon1,
      title:
        "I can’t identify the various real estate taxes and fees.",
      description:
        "Our experts will simplify all the costs, ensuring no hidden fees surprise you.",
    },

    {
      id: "2",
      icon: icon2,
      title:
        "Confused between fixed-rate and floating-rate loans?",
      description:
        "We’ll guide you through the right financing options based on your unique needs.",
    },

    {
      id: "3",
      icon: icon3,
      title:
        "Legal paperwork and documentation are confusing.",
      description:
        "Get help navigating legal paperwork to meet all home-buying requirements.",
    },

    {
      id: "4",
      icon: icon4,
      title:
        "Unsure if you're paying too much?",
      description:
        "Our consultants will help you assess the true market value so you don’t overpay.",
    },
  ];

  return (

    <section className="challenges-section">

      <h4 className="challenge-subtitle">
        Overcome with Common
      </h4>

      <h2 className="challenge-title">
        Home-Buying Challenges
      </h2>

      <div className="challenges-grid">

        {challengesData.map((item) => (

  <div className="challenge-card" key={item.id}>

    {/* LEFT IMAGE */}

    <img
      src={item.icon}
      alt="icon"
      className="challenge-icon"
    />

    {/* RIGHT CONTENT */}

    <div className="challenge-content">

      <div className="challenge-heading-row">
{/* 
        <span className="challenge-number">
          {item.id}
        </span> */}

        <h3>
          {item.title}
        </h3>

      </div>

      <p>
        {item.description}
      </p>

    </div>

  </div>

))}

      </div>

      <button className="consult-btn">
        Book Your Personalized Consultation Now
      </button>

    </section>

  );
}

export default Challenges;
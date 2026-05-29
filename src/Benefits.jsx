import exper from "./assets/exper.png";
import support from "./assets/support.png";
import trust from "./assets/trust.png";
import proven from "./assets/proven.png";
import service from "./assets/service.png";
import location from "./assets/location.png";

function Benefits() {

  const benefits = [
    
    {
      img: exper,
      title: "Expert Property Consultants",
      desc: "Experienced consultants providing tailored advice and  expert guidance through every step of your real estate journey."
    },

    {
      img: support,
      title: "Personalised Support",
      desc: "Personalised support to meet your unique requirement helping you find the perfect property"
    },

    {
      img: trust,
      title: "Transparent Process",
      desc: "A fully transparent process keeping you informed at every stage , building trust and confidence in your investment."
    },

    {
      img: proven,
      title: "Proven Results",
      desc: "Proven track records with successful deals, and satisfied clients, delivering reliable results for all your real estate needs"
    },

    {
      img: service,
      title: "Post-Sale Service",
      desc: "Our commitment extends beyond purchase, offering post sale services to ensure a seem less and stress free transition in your new home."
    },

    {
      img: location,
      title: "Free Site Visits",
      desc: "Enjoy free site visits with our team to help you make informed decisions about your dream property"
    }

  ];

  return (

    <div className="benefits-section">

      <h2>
        Why Choose <span>Brickfolio?</span>
      </h2>

      <div className="benefits-grid">

        {
          benefits.map((item, index) => (

            <div className="benefit-box" key={index}>

              <img src={item.img} alt="" />

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default Benefits;
import buyers from "./assets/buyers.png";
import loan from "./assets/loan.jpg";
import tax from "./assets/tax.jpg";
import couple from "./assets/couple.jpg";

function Consultation() {

  const consultData = [
    {
      image: buyers,
      text: "First-time home buyers who feel overwhelmed by the process.",
    },

    {
      image: loan,
      text: "Those confused about financing options and loan terms.",
    },

    {
      image: tax,
      text: "Buyers unsure about taxes, fees, and hidden costs.",
    },

    {
      image: couple,
      text: "Anyone looking to buy a new home but not sure where to start.",
    },
  ];

  return (

    <section className="consult-section">

      <h4 className="consult-subtitle">
        Who is this
      </h4>

      <h2 className="consult-title">
        Consultation Program For?
      </h2>

      <div className="consult-grid">

        {consultData.map((item, index) => (

          <div className="consult-card" key={index}>

            <img
              src={item.image}
              alt="consult"
              className="consult-image"
            />

            <p>
              {item.text}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Consultation;
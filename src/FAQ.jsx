import { useState } from "react";

function FAQ() {

  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [

    {
      question: "What will I learn during the consultation?",
      answer:
        "You’ll get a detailed understanding of taxes, fees, loan options, property values, and the home-buying process tailored to your needs."
    },

    {
      question: "How long is the consultation?",
      answer:
        "The consultation usually lasts around 30–45 minutes depending on your questions."
    },

    {
      question: "How do I schedule the consultation?",
      answer:
        "After booking, our team will contact you and help schedule a convenient slot."
    },

    {
      question: "What happens if I don't find the consultation helpful?",
      answer:
        "If you attend the consultation, your ₹99 will be refunded completely."
    }

  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (

    <div className="faq-main">

      {/* LEFT BOX */}

      <div className="convince-box">

        <h2>
          Still Not Convinced?
        </h2>

        <p>
          You've read the whole page.
          Why not take the next step
          and meet with us directly in
          the consultation?

          For just ₹99, you've got
          nothing to lose and
          everything to gain!
        </p>

        <button>
          Book Now 99rs
        </button>

      </div>

      {/* RIGHT FAQ */}

      <div className="faq-box">

        <h2>
          FAQs
        </h2>

        {
          faqs.map((item, index) => (

            <div className="faq-item" key={index}>

              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <h4>
                  {item.question}
                </h4>

                <span>
                  {openIndex === index ? "⌃" : "⌄"}
                </span>

              </div>

              {
                openIndex === index && (

                  <p className="faq-answer">
                    {item.answer}
                  </p>

                )
              }

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default FAQ;
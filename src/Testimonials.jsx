import google from "./assets/google.png";
import user1 from "./assets/user1.jpg";
import user2 from "./assets/user2.jpg";
import user3 from "./assets/user3.jpg";
import rating from "./assets/rating.png";

function Testimonials() {

  const reviews = [

    {
      img: user1,
      name: "Ritu Sharma",
      time: "3 weeks ago",
      text:
        "I had a fantastic experience with Brickfolio, largely due to Himanshu kumar. He was clear in explaining the next steps of the bank procedure and kept me updated about the referral bonus until I received it. His professionalism and support made the process much smoother. Highly recommend!"
    },

    {
      img: user2,
      name: "Prerana Chavan",
      time: "2 weeks ago",
      text:
        "I have a good experience with Brickfolio abd specially would like to thank Chirag for helping us at each step to buy our home. He was polite and very sincere towards resolving the issues whatever we had during search of the property. He was always one call away to deal with any of our concerns. Highly recommended!"
    },

    // {
    //   img: user3,
    //   name: "Utkarsha Agrawal",
    //   time: "1 month ago",
    //   text:
    //     "We had a great experience with Brickfolio. Excellent support and detailed guidance throughout the process. Very professional consultation service and highly recommended."
    // }

  ];

  return (

    <div className="testimonial-section">

      <h2>
        Testimonials
      </h2>

      <div className="testimonial-wrapper">

        {/* GOOGLE CARD */}

        <div className="google-card">

          <div className="google-top">

            <img
              src={rating}
              alt=""
              className="rating-img"
            />

            <div className="google-text">

              <h1>Google</h1>

              <h3>average rating</h3>

            </div>

          </div>

          <img
            src={google}
            alt=""
            className="google-logo"
          />

          
        </div>

        {/* REVIEW CARDS */}

        {
          reviews.map((item, index) => (

            <div className="review-card" key={index}>

              <p>
                {item.text}
              </p>

              <div className="review-user">

                <img src={item.img} alt="" />

                <div className="review-info">

                  <h4>{item.name}</h4>

                  <div className="review-bottom">

                    <span className="review-stars">
                      ⭐⭐⭐⭐⭐
                    </span>

                    <small>
                      {item.time}
                    </small>

                  </div>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default Testimonials;
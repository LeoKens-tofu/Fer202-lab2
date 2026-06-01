export const Slider = () => {
  return (
    <>
      <div
        id="pizzaCarousel"
        className="slider carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
          <button
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide-to="3"
            aria-label="Slide 4"
          ></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="pizza1.jpg" alt="Neapolitan Pizza"></img>
            <div className="carousel-caption inner-caption">
              <h2 className="fs-1">Neapolitan Pizza</h2>
              <p className="fs-5">
                If you are looking for a traditional Italian pizza, the
                Neapolitan is the best option!
              </p>
            </div>
          </div>
          <div className="carousel-item ">
            <img src="pizza2.jpg" alt="Neapolitan Pizza"></img>
            <div className="carousel-caption inner-caption">
              <h2 className="fs-1">Neapolitan Pizza</h2>
              <p className="fs-5">
                If you are looking for a traditional Italian pizza, the
                Neapolitan is the best option!
              </p>
            </div>
          </div>
          <div className="carousel-item ">
            <img src="pizza3.jpg" alt="Neapolitan Pizza"></img>
            <div className="carousel-caption inner-caption">
              <h2 className="fs-1">Neapolitan Pizza</h2>
              <p className="fs-5">
                If you are looking for a traditional Italian pizza, the
                Neapolitan is the best option!
              </p>
            </div>
          </div>
          <div className="carousel-item ">
            <img src="pizza4.jpg" alt="Neapolitan Pizza"></img>
            <div className="carousel-caption inner-caption">
              <h2 className="fs-1">Neapolitan Pizza</h2>
              <p className="fs-5">
                If you are looking for a traditional Italian pizza, the
                Neapolitan is the best option!
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev custom-control"
          type="button"
          data-bs-target="#pizzaCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next custom-control"
          type="button"
          data-bs-target="#pizzaCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
};

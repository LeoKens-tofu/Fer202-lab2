export const BookTable = () => {
  return (
    <>
      <div className="container">
        <h2 className="label text-center mb-4">Book Your Table</h2>
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Your Name"
            />
          </div>
          <div className="col-12 col-md-4">
            <input
              type="email"
              className="form-control"
              placeholder="Your Email"
            />
          </div>
          <div className="col-12 col-md-4">
            <select
              className="form-select"
              name="service"
            >
              <option value="">Select a Service</option>
              <option value="birthday">Birthday Party</option>
              <option value="anniversary">Anniversary</option>
              <option value="family">Family Dinner</option>
            </select>
          </div>
        </div>
        <div>
          <textarea 
          className="form-control mt-4 "
          rows="5"
          placeholder="Please write your comment"
          >
          </textarea>
        </div>

        <div className="row">
          <div className="col-12">
            <button className="btn btn-warning label mt-4 px-4 py-2">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

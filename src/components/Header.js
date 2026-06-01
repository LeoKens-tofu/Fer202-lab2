import { IoIosSearch } from "react-icons/io";
export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark ">
        <div className="container py-3">
          <div className="inner-logo fw-bold fs-3">Pizza House</div>
 
          <div className="inner-menu me-auto ms-5">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
          </div>

          <div className="search">
            <form className="d-flex" role="search">
              <input type="text" placeholder="Search..." className="form-control" />
              <button type="submit" className="btn btn-danger">
                <IoIosSearch />
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  )
}
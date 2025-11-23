import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GET_ALL } from "../api/apiService";
import logo from "../assets/images/icons/logo3.png";

function Header() {
  const [categories, setCategories] = useState([]);
  const [cartItemCount, setCartItemCount] = useState(0);

  useEffect(() => {
    const params = {
      pageNumber: 0,
      pageSize: 5,
      sortBy: "categoryId",
      sortOrder: "asc",
    };

    GET_ALL("public/categories", params)
      .then((response) => {
        setCategories(response.content);
        console.log("Categories response:", response.content);
      })
      .catch((error) => {
        console.error("Failed to fetch categories:", error);
      });
  }, []);

  const handleProfileClick = (e) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      e.preventDefault();
      window.location.href = "/login";
    }
  };

  return (
    <header className="section-header">
      {/* Navbar trên cùng */}
      <nav className="navbar d-none d-md-flex p-md-0 navbar-expand-sm navbar-light border-bottom">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarTop4"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarTop4">
            <ul className="navbar-nav mr-auto">
              <li>
                <span className="nav-link">
                  Xin chào, <a href="/login">Đăng nhập</a> or{" "}
                  <a href="/register">Đăng kí</a>
                </span>
              </li>
              {/* <li>
                <a href="#" className="nav-link">
                  Deals
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  Sell
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  Help
                </a>
              </li> */}
            </ul>
            <ul className="navbar-nav">
              {/* <li>
                <a href="#" className="nav-link">
                  <img src="../assets/images/icons/flags/US.png" height="16" alt="flag" />{" "}
                  Ship to
                </a>
              </li> */}
              {/* <li className="nav-item dropdown">
                <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                  Watchlist
                </a>
                <ul className="dropdown-menu small">
                  <li>
                    <a className="dropdown-item" href="#">
                      First item
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Second item
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Third item
                    </a>
                  </li>
                </ul>
              </li> */}
              <li>
                <Link to="/Profile" className="nav-link" onClick={handleProfileClick}>
                  <i className="fa fa-user"></i>
                </Link>
              </li>
              <li>
                <Link to="/Cart" className="nav-link">
                  <i className="fa fa-shopping-cart"></i>
                  {cartItemCount > 0 && <span className="notify">{cartItemCount}</span>}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header chính */}
      <div className="container">
        <section className="header-main border-bottom">
          <div className="row row-sm align-items-center">
            <div className="col-6 col-sm col-md col-lg flex-grow-0">
              <Link to="/Home" className="brand-wrap">
                <img className="logo" src={logo} alt="Brand Logo" />
              </Link>
            </div>
            <div className="col-lg-6 col-xl col-md-5 col-sm-12 flex-grow-1">
              <form action="#" className="search-header">
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Tìm kiếm" />
                  {/* <select className="custom-select border-left" name="category_name">
                    <option value="">All type</option>
                    <option value="codex">Special</option>
                    <option value="comments">Only best</option>
                    <option value="content">Latest</option>
                  </select> */}
                </div>
              </form>
            </div>
            <div className="col col-lg col-md flex-grow-0">
              <button className="btn btn-block btn-primary" type="submit">
                Tìm
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Navbar chính */}
      <nav className="navbar navbar-main navbar-expand pl-0">
        <div className="container"> {/* Thêm container để căn giữa */}
        <ul className="navbar-nav flex-wrap justify-content-center w-100">
          <li className="nav-item">
            <a className="nav-link" href="/">
              Home
            </a>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="">
              danh sách sản phẩm
            </a>
            <div className="dropdown-menu dropdown-large">
              <nav className="row">
                <div className="col-6">
                  {categories.map((category) => (
                    <a key={category.categoryId} className="dropdown-item" href={`/ListingGrid?categoryId=${category.categoryId}`}>
                      {category.categoryName}
                    </a>
                  ))}
                  <a className="dropdown-item" href="/ListingGrid">
                    Toàn bộ sản phẩm
                  </a>
                </div>
              </nav>
            </div>
          </li>
          {/* <li className="nav-item">
            <a className="nav-link" href="#">
              Electronics
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              Fashion
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              Beauty
            </a>
          </li> */}
        </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;

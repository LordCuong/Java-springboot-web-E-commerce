import React, { useEffect, useState } from "react";
import { GET_ALL } from "../../api/apiService";
import starsActive from "../../assets/images/icons/stars-active.svg";
import starsDisable from "../../assets/images/icons/starts-disable.svg";
import { Link } from "react-router-dom";

const Section1 = () => {
  const [categories, setCategories] = useState([]); // Danh sách danh mục
  const [products, setProducts] = useState({}); // Sản phẩm theo từng danh mục

  useEffect(() => {
    console.log("Fetching categories...");

    GET_ALL("http://localhost:8080/api/public/categories", {
      pageNumber: 0,
      pageSize: 3, // Đảm bảo lấy đúng 3 danh mục
      sortBy: "categoryId",
      sortOrder: "asc",
    })
      .then((response) => {
        console.log("Categories response:", response);

        if (response && response.content && response.content.length > 0) {
          setCategories(response.content); // Cập nhật danh mục vào state

          // Gọi API lấy sản phẩm cho từng danh mục
          response.content.forEach((category) => {
            console.log(`Fetching products for category: ${category.categoryName} (ID: ${category.categoryId})`);

            GET_ALL(`http://localhost:8080/api/public/categories/${category.categoryId}/products`, {
              pageNumber: 0,
              pageSize: 5,
              sortBy: "productId",
              sortOrder: "asc",
            })
              .then((res) => {
                console.log(`Products for category ${category.categoryName}:`, res.content);

                if (res && res.content) {
                  setProducts((prevProducts) => ({
                    ...prevProducts,
                    [category.categoryId]: res.content,
                  }));
                }
              })
              .catch((error) => {
                console.error(`Lỗi khi lấy sản phẩm cho danh mục ${category.categoryId}:`, error);
              });
          });
        }
      })
      .catch((error) => {
        console.error("Lỗi khi lấy danh mục sản phẩm:", error);
      });
  }, []);

  return (
    <>
      {categories.map((category) => (
        <section key={category.categoryId} className="padding-bottom">
          <header className="section-heading mb-4">
            <h3 className="title-section">{category.categoryName}</h3>
          </header>
          <div className="row">
            {products[category.categoryId]?.length > 0 ? (
              products[category.categoryId].map((row) => (
                <div className="col-xl-3 col-lg-3 col-md-4 col-6" key={row.productId}>
                  <div className="card card-product-grid">
                    <Link to={`/Detail?productId=${row.productId}`} className="img-wrap">
                      <img
                        src={`http://localhost:8080/api/public/products/image/${row.image}`}
                        alt={row.productName}
                      />
                    </Link>
                    <figcaption className="info-wrap">
                      <div className="rating-wrap">
                        <ul className="rating-stars mb-1">
                          <li className="stars-active">
                            <img src={starsActive} alt="" />
                          </li>
                          <li>
                            <img src={starsDisable} alt="" />
                          </li>
                        </ul>
                      </div>
                      <div>
                        <Link to={`/Detail?productId=${row.productId}`} className="title">
                          {row.productName}
                        </Link>
                      </div>
                      <div className="price h5 mt-2">${row.price}</div>
                    </figcaption>
                  </div>
                </div>
              ))
            ) : (
              <p>Không có sản phẩm nào.</p>
            )}
          </div>
        </section>
      ))}
    </>
  );
};

export default Section1;

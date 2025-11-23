import React, { useState, useEffect } from 'react';
import { GET_ALL } from '../../api/apiService';

// Import ảnh mặc định cho sản phẩm
import banner4 from '../../assets/images/banners/ban2.jpg';
import banner5 from '../../assets/images/banners/ban3.jpg';
import item1 from '../../assets/images/items/1.jpg';
import item2 from '../../assets/images/items/2.jpg';
import item3 from '../../assets/images/items/3.jpg';
import item4 from '../../assets/images/items/4.jpg';
import item5 from '../../assets/images/items/5.jpg';
import item6 from '../../assets/images/items/6.jpg';

const Deal = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = {
      pageNumber: 0,
      pageSize: 6,
      sortBy: "productId",
      sortOrder: "desc"
    };

    GET_ALL('public/products', params)
      .then((response) => {
        setProducts(response.content);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy sản phẩm:", error);
        setProducts(defaultProducts);
        setLoading(false);
      });
  }, []);

  const defaultProducts = [
    { image: item1, productName: 'Just another product', price: 45, oldPrice: 90, discount: 10 },
    { image: item2, productName: 'Some item name', price: 45, oldPrice: 90, discount: 85 },
    { image: item3, productName: 'Great product name', price: 45, oldPrice: 90, discount: 10 },
    { image: item4, productName: 'Another product name', price: 45, oldPrice: 90, discount: 90 },
    { image: item5, productName: 'Some category', price: 45, oldPrice: 90, discount: 20 },
    { image: item6, productName: 'Home inventory', price: 45, oldPrice: 90, discount: 20 },
  ];

  const displayProducts = products.length > 0 ? products.map(p => ({
    image: p.image ? `http://localhost:8080/api/public/products/image/${p.image}` : item1,
    productName: p.productName,
    price: typeof p.price === 'number' ? p.price.toFixed(2) : p.price.toString(),
    oldPrice: p.oldPrice,
    discount: p.discount
  })) : defaultProducts;

  return (
    <>
      <section className="padding-bottom">
        <div className="row">
          <aside className="col-md-6">
            <div className="card card-banner-lg bg-dark">
              <img src={banner4} className="card-img opacity" alt="Big Deal on Clothes" />
              {/* <div className="card-img-overlay text-white">
                <h2 className="card-title">Big Deal on Clothes</h2>
                <p className="card-text" style={{ maxWidth: '80%' }}>
                  This is a wider card with text below and Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </p>
                <a href="#" className="btn btn-light">Discover</a>
              </div> */}
            </div>
          </aside>
          <div className="col-md-6">
            <div className="card card-banner-lg bg-dark">
              <img src={banner5} className="card-img opacity" alt="Great Bundle for You" />
              {/* <div className="card-img-overlay text-white">
                <h2 className="card-title">Great Bundle for You</h2>
                <p className="card-text" style={{ maxWidth: '80%' }}>
                  Card with text below and Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </p>
                <a href="#" className="btn btn-light">Discover</a>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      <section className="padding-bottom">
        <header className="section-heading mb-4">
          <h3 className="title-section">Giảm giá</h3>
        </header>

        <div className="row row-sm">
          {loading ? (
            <p>Loading...</p>
          ) : (
            displayProducts.map((product, index) => (
              <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-6">
                <div className="card card-sm card-product-grid">
                  <a href={`/product/${index}`} className="img-wrap">
                    <b className="badge badge-danger mr-1">{product.discount}% OFF</b>
                    <img src={product.image} alt={product.productName} />
                  </a>
                  <figcaption className="info-wrap">
                    <a href={`/product/${index}`} className="title">{product.productName}</a>
                    <div className="price-wrap">
                      <span className="price">${product.price}</span>
                      <del className="price-old">${product.oldPrice}</del>
                    </div>
                  </figcaption>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
};

export default Deal;

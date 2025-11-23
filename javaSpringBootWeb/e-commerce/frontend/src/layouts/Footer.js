import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';

class Footer extends Component {
  render() {
    return (
      <footer className="section-footer bg-secondary text-white">
        <div className="container">
          {/* Footer Top */}
          <section className="footer-top padding-y-lg">
            <div className="row">
              {/* Contact Us */}
              <aside className="col-md-4 col-12">
                <article className="mr-md-4">
                  <h5 className="title">Liên hệ với chúng tôi</h5>
                  {/* <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in feugiat lorem.</p> */}
                  <ul className="list-icon">
                    <li><i className="icon fa fa-map-marker"></i> 542 Fake Street, Cityname 10021 Netherlands</li>
                    <li><i className="icon fa fa-envelope"></i> info@example.com</li>
                    <li><i className="icon fa fa-phone"></i> (800) 060-0730, (800) 060-0730</li>
                    <li><i className="icon fa fa-clock"></i> Mon-Sat 10:00pm - 7:00pm</li>
                  </ul>
                </article>
              </aside>

              {/* Information */}
              <aside className="col-md col-6">
                <h5 className="title">Thông tin</h5>
                <ul className="list-unstyled">
                  <li><Link to="#">Về chúng tôi</Link></li>
                  <li><Link to="#">Bảo hành</Link></li>
                  <li><Link to="#">Chi nhánh</Link></li>
                  <li><Link to="#">chính sách</Link></li>
                  <li><Link to="#">bản đồ</Link></li>
                </ul>
              </aside>

              {/* My Account */}
              <aside className="col-md col-6">
                <h5 className="title">Về tài khoản</h5>
                <ul className="list-unstyled">
                  <li><Link to="#">Liên hệ với chúng tôi</Link></li>
                  <li><Link to="#">Hoàn tiền</Link></li>
                  <li><Link to="#">Thông tin đơn hàng</Link></li>
                  <li><Link to="#">THông tin vận chuyển</Link></li>
                  {/* <li><Link to="#">Open dispute</Link></li> */}
                </ul>
              </aside>

              {/* Newsletter */}
              <aside className="col-md-4 col-12">
                <h5 className="title">Newsletter</h5>
                {/* <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in feugiat lorem.</p> */}
                <form className="form-inline mb-3">
                  <input type="text" placeholder="Email" className="border-0 w-auto form-control" />
                  <button className="btn ml-2 btn-warning">Subscribe</button>
                </form>
                <p className="text-white-50 mb-2">Follow us on social media</p>
                <div>
                  <a href="#" className="btn btn-icon btn-outline-light"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="btn btn-icon btn-outline-light"><i className="fab fa-twitter"></i></a>
                  <a href="#" className="btn btn-icon btn-outline-light"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="btn btn-icon btn-outline-light"><i className="fab fa-youtube"></i></a>
                </div>
              </aside>
            </div>
          </section>

          {/* Footer Bottom */}
          <section className="footer-bottom text-center">
            <p className="text-white">Privacy Policy - Terms of Use - User Information Legal Enquiry Guide</p>
            <p className="text-muted"> &copy; 2019 Company name, All rights reserved </p>
            <br />
          </section>
        </div>
      </footer>
    );
  }
}

export default Footer;

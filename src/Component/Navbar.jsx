import  { useState } from 'react'
import { Link } from 'react-router-dom';
export default function Navbar() {
  let [settingData, ] = useState({
    map1: import.meta.env.VITE_APP_MAP1,
    email: import.meta.env.VITE_APP_EMAIL,
    facebook: import.meta.env.VITE_APP_FACEBOOK,
    instagram: import.meta.env.VITE_APP_INSTAGRAM,
    youtube: import.meta.env.VITE_APP_YOUTUBE,
    linkdin: import.meta.env.VITE_APP_LINKDIN,
    siteName: import.meta.env.VITE_APP_SITENAME,
    whatsapp: import.meta.env.VITE_APP_WHATSAPP,
    twitter: import.meta.env.VITE_APP_TWITTER,
    address: import.meta.env.VITE_APP_ADDRESS,
    phone: import.meta.env.VITE_APP_PHONE,


  })
  return (
    <div>
      <header id="header" className="header fixed-top">

        <div className="topbar d-flex align-items-center dark-background">
          <div className="container d-flex justify-content-center justify-content-md-between">
            <div className="contact-info d-flex align-items-center">

              <i className=" ms-2 bi bi-geo-alt d-flex align-items-center"><Link
                to={`${settingData.address}`} target='_blank'>{settingData.address}</Link></i>
              
              <i className="ms-2 bi bi-envelope d-flex align-items-center"><Link
                to={`mailto:${settingData.email}`} target='_blank'>{settingData.email}</Link></i>
              <i className=" ms-2 bi bi-telephone d-flex align-items-center"><Link
                to={`tel:${settingData.phone}`} target='_blank'>{settingData.phone}</Link></i>
              <i className=" ms-2 bi bi-whatsapp d-flex align-items-center"><Link
                to={`https:wa.me/${settingData.whatsapp}`} target='_blank'>{settingData.whatsapp}</Link></i>

            </div>
            <div className="social-links d-none d-md-flex align-items-center">
              <Link to={settingData.twitter} target='_black' className="twitter"><i className="bi bi-twitter-x"></i></Link>
              <Link to={settingData.facebook}  target='_black'className="facebook"><i className="bi bi-facebook"></i></Link>
              <Link to={settingData.instagrm} target='_black' className="instagram"><i className="bi bi-instagram"></i></Link>
              <Link to={settingData.linkdin} target='_black' className="linkedin"><i className="bi bi-linkedin"></i></Link>
              <Link to={settingData.youtube} target='_black' className="youtube"><i className="bi bi-youtube"></i></Link>
            </div>
          </div>
        </div>

        <div className="branding d-flex align-items-cente">

          <div className="container position-relative d-flex align-items-center justify-content-between">
            <Link to="index.html" className="logo d-flex align-items-center">


              <h1 className="sitename">{settingData.siteName}</h1>
            </Link>

            <nav id="navmenu" className="navmenu">
              <ul>
                <li><Link to="index.html" className="active">Home</Link></li>
                <li><Link to="about.html">About</Link></li>
                <li><Link to="departments.html">Departments</Link></li>
                <li><Link to="services.html">Services</Link></li>
                <li><Link to="doctors.html">Doctors</Link></li>
                <li className="dropdown"><Link to="#"><span>More Pages</span> <i className="bi bi-chevron-down toggle-dropdown"></i></Link>
                  <ul>
                    <li><Link to="department-details.html">Department Details</Link></li>
                    <li><Link to="service-details.html">Service Details</Link></li>
                    <li><Link to="appointment.html">Appointment</Link></li>
                    <li><Link to="testimonials.html">Testimonials</Link></li>
                    <li><Link to="faq.html">Frequently Asked Questions</Link></li>
                    <li><Link to="gallery.html">Gallery</Link></li>
                    <li><Link to="terms.html">Terms</Link></li>
                    <li><Link to="privacy.html">Privacy</Link></li>
                    <li><Link to="404.html">404</Link></li>
                  </ul>
                </li>
                <li className="dropdown"><Link to="#"><span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></Link>
                  <ul>
                    <li><Link to="#">Dropdown 1</Link></li>
                    <li className="dropdown"><Link to="#"><span>Deep Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></Link>
                      <ul>
                        <li><Link to="#">Deep Dropdown 1</Link></li>
                        <li><Link to="#">Deep Dropdown 2</Link></li>
                        <li><Link to="#">Deep Dropdown 3</Link></li>
                        <li><Link to="#">Deep Dropdown 4</Link></li>
                        <li><Link to="#">Deep Dropdown 5</Link></li>
                      </ul>
                    </li>
                    <li><Link to="#">Dropdown 2</Link></li>
                    <li><Link to="#">Dropdown 3</Link></li>
                    <li><Link to="#">Dropdown 4</Link></li>
                  </ul>
                </li>
                <li><Link to="contact.html">Contact</Link></li>
              </ul>
              <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
            </nav>

          </div>

        </div>

      </header>
    </div>
  )
}

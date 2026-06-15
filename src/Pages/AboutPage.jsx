import'react'
import Breadcrum from './../Component/Breadcrum';
import About from './../Component/About';
import Feature from './../Component/Feature';
import Testimonial from './../Component/Testimonial';
import Faq from './../Component/Faq';

export default function AboutPage() {
  return (
    <>
      <Breadcrum title="About us" description="Heritage Ally is an online shopping platform offering quality products, secure transactions, and a seamless shopping experience. We connect customers with trusted sellers while ensuring convenience, affordability, and satisfaction." />
      <About/>
      <Feature/>
      <Testimonial/>
      <Faq/>
    </>
  )
}

import 'react'
import Breadcrum from './../Component/Breadcrum';
import Faq from './../Component/Faq';

export default function FaqPage() {
  return (
    <>
      <Breadcrum title="Frequenty Asked Questions" description="Welcome to the Heritage Ally FAQ section. Here you'll find answers to the most common questions about our products, orders, payments, shipping, returns, and customer support. We are committed to providing a smooth and secure shopping experience while bringing authentic handcrafted and heritage-inspired products to our customers. If you cannot find the answer you're looking for, please feel free to contact our support team for assistance." />
      <Faq/>
    </>
  )
}

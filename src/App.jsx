
import 'react'
import { BrowserRouter, Routes, Route  } from "react-router-dom";
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';

import HomePage from './Pages/HomePage';
import AboutPage from './Pages/AboutPage';
import ShopPage from './Pages/ShopPage';
import FeaturePage from './Pages/FeaturePage';
import FaqPage from './Pages/FaqPage';
import ContactUsPage from './Pages/ContactUsPage';
import ErrorPage from './Pages/ErrorPage';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import TermAndConditionPolicy from './Pages/TermAndConditionPolicy';


export default function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="" element={<HomePage/>} />
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/shop" element={<ShopPage/>}/>
        <Route path="/feature" element={<FeaturePage/>}/>
        <Route path="/faq" element={<FaqPage/>}/>
        <Route path="/contactus" element={<ContactUsPage/>}/>
        <Route path="/*" element={<ErrorPage/>}/>
        <Route path="/privicy" element={<PrivacyPolicy/>}/>
        <Route path="/termandcondition" element={<TermAndConditionPolicy/>}/>








      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

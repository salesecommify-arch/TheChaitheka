import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Franchise from "./pages/Franchise"
import Ourstory from "./pages/Ourstory";
import Whyus from "./pages/Whyus";
import FAQ from "./pages/Faq";
import ImageGallery from "./pages/ImageGallery";

function App(){


return(

<>


<Header/>


<Routes>


<Route 
 path="/"
 element={<Home/>}
/>


<Route
 path="/franchise"
 element={
  <Franchise/>
 }
/>


<Route
 path="/story"
 element={
   <Ourstory/>
 }
/>


<Route
 path="/why-us"
 element={
  <Whyus/>
 }
/>


<Route
 path="/faq"
 element={
  <FAQ/>
 }
/>

<Route 
path="/testimonials"
element={
  <ImageGallery/>
}
/>  


</Routes>
<Footer/>

</>

)

}


export default App;
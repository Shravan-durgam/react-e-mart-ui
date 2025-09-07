import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./stores/pages/LandingPage";
import MobilePage from "./stores/pages/MobilePage";
import ComputerPage from "./stores/pages/ComputerPage";
import WatchPage from "./stores/pages/WatchPage";
import MenPage from "./stores/pages/MenPage";
import WomenPage from "./stores/pages/WomenPage";
import FurniturePage from "./stores/pages/FurniturePage";
import AcPage from "./stores/pages/AcPage";
import ElectronicsPage from "./stores/pages/ElectronicsPage";
import FridgePage from "./stores/pages/FridgePage";
import BooksPage from "./stores/pages/BooksPage";
import MobileSingle from "./singles/MobileSingle";
import UserCart from "./stores/UserCart";
import ComputerSingle from "./singles/ComputerSingle";
import WatchSingle from "./singles/WatchSingle";
import MenSingle from "./singles/MenSingle";
import WomenSingle from "./singles/WomenSingle";
import FurnitureSingle from "./singles/FurnitureSingle";
import AcSingle from "./singles/AcSingle";
import ElectronicsSingle from "./singles/ElectronicsSingle";
import FridgesSingle from "./singles/FridgesSingle";
import BooksSingle from "./singles/BooksSingle";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mobiles" element={<MobilePage />} />
        <Route path="/computers" element={<ComputerPage />} />
        <Route path="/watches" element={<WatchPage />} />
        <Route path="/men" element={<MenPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/ac" element={<AcPage />} />
        <Route path="/electronics" element={<ElectronicsPage />} />
        <Route path="/fridges" element={<FridgePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/cart" element={<UserCart />} />
          <Route path="/mobiles/:id" element={<MobileSingle />} />
          <Route path="/computers/:id" element={<ComputerSingle />} />
          <Route path="/watches/:id" element={<WatchSingle />} />
          <Route path="/men/:id" element={<MenSingle />} />
          <Route path="/women/:id" element={<WomenSingle />} />
          <Route path="/furniture/:id" element={<FurnitureSingle />} />
          <Route path="/ac/:id" element={<AcSingle />} />
          <Route path="/electronics/:id" element={<ElectronicsSingle />} />
          <Route path="/fridges/:id" element={<FridgesSingle />} />
          <Route path="/books/:id" element={<BooksSingle />} />
      </Routes>
    </div>
  );
};

export default App;

import React, { useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import HeroSection from "./Components/HeroSection/HeroSection";
import PhotoUpload from "./Components/PhotoUpload/PhotoUpload";
import Thumbnails from "./Components/Thumbnails/Thumbnails";
import ThankYouPage from "./Components/ThankYouPage/ThankYouPage";

function App() {
  const [showUpload, setShowUpload] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const uploadRef = useRef(null);

  const scrollToRef = (ref) => ref.current?.scrollIntoView({ behavior: "smooth" });

  const handleStartUpload = () => {
    setShowUpload(true);
    setTimeout(() => scrollToRef(uploadRef), 300);
  };

  const handleUploadComplete = (urls) => {
    setUploadedPhotos(urls);
    setShowThumbnails(true);
    setTimeout(() => scrollToRef(uploadRef), 300);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection onStartUpload={handleStartUpload} />
              {showUpload && (
                <div ref={uploadRef}>
                  <PhotoUpload onUploadComplete={handleUploadComplete} />
                </div>
              )}
              {showThumbnails && <Thumbnails uploadedPhotos={uploadedPhotos} />}
            </>
          }
        />
        <Route path="/thankyou" element={<ThankYouPage />} />
      </Routes>
    </Router>
  );
}

export default App;

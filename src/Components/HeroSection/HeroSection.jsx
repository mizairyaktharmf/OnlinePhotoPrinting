import React from "react";
import "./HeroSection.css";

function HeroSection({ onStartUpload }) {
  return (
    <section id="intro">
      <div className="introContent">
        <h1 className="introTitle">
          Turn Your Digital Moments into Real Memories.
        </h1>
        <p className="introDesc">
          Upload your photos in seconds, choose your print style and size, 
          and we’ll deliver premium-quality prints straight to your home — 
          your online photo studio made simple.
        </p>

        {/* Button triggers the function passed from App */}
        <button className="startBtn" onClick={onStartUpload}>
          Start to Upload
        </button>
      </div>
    </section>
  );
}

export default HeroSection;

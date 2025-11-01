import React, { useState } from "react";
import "./PhotoUpload.css";

function PhotoUpload({ onUploadComplete }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const cloudName = "YOUR_CLOUD_NAME"; 
  const uploadPreset = "YOUR_UNSIGNED_PRESET"; 

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      setMessage("You can only upload up to 5 photos.");
      setIsSuccess(false);
      return;
    }
    setSelectedFiles(files);
    setMessage("");
    setIsSuccess(false);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      setMessage("Please select at least one photo.");
      setIsSuccess(false);
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      const uploadedUrls = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        const formData = new FormData();
        formData.append("file", selectedFiles[i]);
        formData.append("upload_preset", uploadPreset);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();
        uploadedUrls.push(data.secure_url); // store URLs
      }

      setMessage("✅ Upload successful!");
      setIsSuccess(true);
      setSelectedFiles([]);

      // Trigger callback to show Thumbnails
      if (onUploadComplete) {
        onUploadComplete(uploadedUrls);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload failed. Please try again.");
      setIsSuccess(false);
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="photo-upload-section">
      <h2>Upload Your Photos</h2>
      <p>You can upload up to 5 photos at once.</p>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
      />

      <button
        onClick={handleUpload}
        disabled={uploading || selectedFiles.length === 0}
      >
        {uploading ? "Uploading..." : "Submit"}
      </button>

      {message && (
        <p className={`message ${isSuccess ? "success" : "error"}`}>
          {message}
        </p>
      )}
    </section>
  );
}

export default PhotoUpload;

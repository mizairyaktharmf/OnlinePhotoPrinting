import React, { useState } from "react";
import "./PhotoUpload.css";

function PhotoUpload({ onUploadComplete }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // ✅ Your actual Cloudinary credentials
  const cloudName = "ddsl3aj69";
  const uploadPreset = "Online_Photo_Printing";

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
          { method: "POST", body: formData }
        );

        const data = await response.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
        }
      }

      setMessage("✅ Upload successful!");
      setIsSuccess(true);
      setSelectedFiles([]);

      // Trigger parent callback
      if (onUploadComplete) {
        onUploadComplete(uploadedUrls);
      }
    } catch (error) {
      console.error("Cloudinary Upload Error:", error);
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

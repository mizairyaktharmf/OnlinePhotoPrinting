import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Thumbnails.css";

const sizePriceMap = {
  "4x6": 1.5,
  "5x7": 3,
  "8x10": 5,
};

function Thumbnails({ uploadedPhotos = [] }) {
  const navigate = useNavigate();
  const cloudName = "ddsl3aj69";
  const uploadPreset = "Online_Photo_Printing";
  const companyPhone = "+971562393573";

  const [photos, setPhotos] = useState(
    uploadedPhotos.map((url, index) => ({
      id: index,
      name: `Photo-${index + 1}`,
      url,
      size: "4x6",
      hq: false,
      price: sizePriceMap["4x6"],
    }))
  );

  const [userDetails, setUserDetails] = useState({
    fullName: "",
    address: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [uploadingIndex, setUploadingIndex] = useState(null);

  // ======= Handle functions =======
  const handleSizeChange = (index, size) => {
    const updated = [...photos];
    updated[index].size = size;
    updated[index].price = sizePriceMap[size] + (updated[index].hq ? 1 : 0);
    setPhotos(updated);
  };

  const handleHQToggle = (index) => {
    const updated = [...photos];
    updated[index].hq = !updated[index].hq;
    updated[index].price =
      sizePriceMap[updated[index].size] + (updated[index].hq ? 1 : 0);
    setPhotos(updated);
  };

  const handleRemove = (index) => {
    const updated = [...photos];
    updated.splice(index, 1);
    setPhotos(updated);
  };

  const handleChangePhoto = async (index, file) => {
    if (!file) return;
    setUploadingIndex(index);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: formData }
      );

      const data = await response.json();
      if (data.secure_url) {
        const updated = [...photos];
        updated[index].url = data.secure_url;
        setPhotos(updated);
      }
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed. Try again.");
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleInputChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const totalPrice = photos.reduce((acc, photo) => acc + photo.price, 0);

  const constructOrderMessage = () => {
    const photosMsg = photos
      .map(
        (p, idx) =>
          `${idx + 1}) ${p.name} - ${p.size} - ${p.hq ? "HQ" : "Standard"} - ${
            p.url
          }`
      )
      .join("\n");

    return `
New Photo Order:
Name: ${userDetails.fullName}
Phone: ${userDetails.phone}
Address: ${userDetails.address}

Payment Method: ${paymentMethod}
Total Price: AED ${totalPrice.toFixed(2)}

Photos:
${photosMsg}
    `;
  };

  const saveOrder = () => {
    const message = constructOrderMessage();
    sessionStorage.setItem("orderMessage", message);
    localStorage.setItem("lastOrderMessage", message);
  };

  const handlePayNow = () => {
    if (photos.length === 0) return alert("Upload at least one photo.");
    if (!userDetails.fullName || !userDetails.address || !userDetails.phone)
      return alert("Fill all user details.");

    saveOrder();

    // Stripe (opens in new tab)
    window.open(
      "https://buy.stripe.com/test_4gMcN5c7oa6GbbIgOq5gc00",
      "_blank"
    );

    navigate("/thankyou");
  };

  const handleTestPay = () => {
    if (photos.length === 0) return alert("Upload at least one photo.");
    if (!userDetails.fullName || !userDetails.address || !userDetails.phone)
      return alert("Fill all user details.");

    saveOrder();
    navigate("/thankyou");
  };

  return (
    <div className="thumbnails-container">
      <h2>Review Your Photos</h2>

      <div className="photos-grid">
        {photos.map((photo, index) => (
          <div className="photo-row" key={photo.id}>
            <img src={photo.url} alt={photo.name} className="thumbnail" />

            <select
              value={photo.size}
              onChange={(e) => handleSizeChange(index, e.target.value)}
            >
              {Object.keys(sizePriceMap).map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <label>
              <input
                type="checkbox"
                checked={photo.hq}
                onChange={() => handleHQToggle(index)}
              />
              HQ (+1 AED)
            </label>

            <span>AED {photo.price.toFixed(2)}</span>
            <button onClick={() => handleRemove(index)}>Remove</button>

            <label className="change-label">
              {uploadingIndex === index ? "Uploading..." : "Change"}
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => handleChangePhoto(index, e.target.files[0])}
              />
            </label>
          </div>
        ))}
      </div>

      <h3>Total Price: AED {totalPrice.toFixed(2)}</h3>

      <div className="user-details">
        <input
          type="text"
          placeholder="Full Name"
          name="fullName"
          value={userDetails.fullName}
          onChange={handleInputChange}
        />
        <input
          type="text"
          placeholder="Address"
          name="address"
          value={userDetails.address}
          onChange={handleInputChange}
        />
        <input
          type="text"
          placeholder="Phone Number"
          name="phone"
          value={userDetails.phone}
          onChange={handleInputChange}
        />
      </div>

      <div className="payment-method">
        <label>
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === "card"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Card
        </label>
        <label>
          <input
            type="radio"
            name="payment"
            value="crypto"
            checked={paymentMethod === "crypto"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Crypto
        </label>
      </div>

      <button className="pay-button" onClick={handlePayNow}>
        Pay Now
      </button>
      <button className="pay-button test-pay" onClick={handleTestPay}>
        Test Pay
      </button>
    </div>
  );
}

export default Thumbnails;

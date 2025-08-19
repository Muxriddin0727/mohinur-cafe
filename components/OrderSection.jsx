"use client";

import { useState } from "react";

const MENU_ITEMS = [
  "Beef Lovers Pizza",
  "Beef Delight Burger",
  "Chicken Tonkatsu Ramen",
  "Assorted Fruit Salad",
  "Belgian Waffles",
];

const SIDE_ITEMS = [
  "French Fries",
  "Garlic Bread",
  "Szechuan Sauce",
  "Caesar Salad",
  "Coleslaw",
];

const OrderSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderItem, setOrderItem] = useState("");   // main food
  const [sideItem, setSideItem] = useState("");     // additional food
  const [quantity, setQuantity] = useState(1);
  const [when, setWhen] = useState("");             // datetime-local string
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const decreaseQuantity = () => setQuantity((q) => Math.max(1, q - 1));
  const increaseQuantity = () => setQuantity((q) => q + 1);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!name.trim()) return alert("Please enter your name.");
    if (!phone.trim()) return alert("Please enter your phone number.");
    if (!orderItem) return alert("Please select your food.");
    if (!when) return alert("Please choose date and time.");
    if (!address.trim()) return alert("Please enter your address.");

    const payload = {
      name,
      phone,
      orderItem,
      sideItem: sideItem || null,
      quantity,
      when,
      address,
      notes: notes || null,
    };

    console.log("Order submitted:", payload);
    alert("Thank you! Your order has been submitted.");

    // Optional reset:
    // setName(""); setPhone(""); setOrderItem(""); setSideItem("");
    // setQuantity(1); setWhen(""); setAddress(""); setNotes("");
  };

  return (
    <section
      id="order"
      className="py-16 px-8 bg-gray-100 rounded-lg max-w-4xl mx-auto my-16"
    >
      <h3 className="text-center text-xl text-sunset mb-2">Order Now</h3>
      <h1 className="text-center text-3xl text-gray-800 mb-8">Free and Fast</h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Name + Phone */}
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 border rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="phone">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter your number"
              className="w-full p-2 border rounded"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              required
            />
          </div>
        </div>

        {/* Order + Additional Food */}
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="orderItem">
              Order
            </label>
            <select
              id="orderItem"
              className="w-full p-2 border rounded"
              value={orderItem}
              onChange={(e) => setOrderItem(e.target.value)}
              required
            >
              <option value="" disabled>
                Select your food
              </option>
              {MENU_ITEMS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="sideItem">
              Additional Food
            </label>
            <select
              id="sideItem"
              className="w-full p-2 border rounded"
              value={sideItem}
              onChange={(e) => setSideItem(e.target.value)}
            >
              <option value="" disabled>
                Select Sides
              </option>
              {SIDE_ITEMS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quantity + DateTime */}
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1">Item Quantity</label>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={decreaseQuantity}
                className="bg-sunset text-white px-3 py-1 rounded"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                readOnly
                min={1}
                className="w-16 p-2 border rounded text-center"
              />
              <button
                type="button"
                onClick={increaseQuantity}
                className="bg-sunset text-white px-3 py-1 rounded"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="when">
              Date and Time
            </label>
            <input
              id="when"
              type="datetime-local"
              className="w-full p-2 border rounded"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Address + Notes */}
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="address">
              Address
            </label>
            <textarea
              id="address"
              placeholder="Enter your address"
              className="w-full p-2 border rounded"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-gray-700 mb-1" htmlFor="notes">
              Additional Info (if any)
            </label>
            <textarea
              id="notes"
              placeholder="Start typing"
              className="w-full p-2 border rounded"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-sunset text-white p-3 rounded hover:bg-jellyBeanBlue transition"
        >
          Order Now
        </button>
      </form>
    </section>
  );
};

export default OrderSection;
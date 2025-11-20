import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import {
  FaShoppingCart,
  FaCar,
  FaMotorcycle,
  FaTruck,
  FaHome,
} from "react-icons/fa";
import "./index.css";
import download1 from "./assets/download1.jpeg";
import download2 from "./assets/download2.jpeg";
import download3 from "./assets/download3.jpeg";
import download4 from "./assets/download4.jpeg";
import logo from "./assets/Logo2.png";
import BookingPage from "./pages/BookingPage";
// Theme System
import { initTheme, setTheme } from "./theme";
import CheckoutPage from "./pages/CheckoutPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import useFadeIn from "./utils/useFadeIn";
import Layout from "./components/Layout";





// import Footer from "./components/Footer";
// ----------------- MAIN PAGE -----------------
function MainPage({ cart, setCart, searchQuery, setSearchQuery,themeMode,toggleTheme}) {
  const [selectedCategory, setSelectedCategory] = useState("Bike");
  const searchInputRef = useRef(null);
  const location = useLocation();

  const [services, setServices] = useState([]);

  useEffect(() => {
    if (location.pathname === "/" && searchInputRef.current) {
      setTimeout(() => searchInputRef.current.focus(), 100);
    }
  }, [location]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  const galleryImages = [download1, download2, download3, download4];

  const spareParts = {
    Bike: [
      { name: "Bike Oil Filter", price: 150 },
      { name: "Bike Brake Pads", price: 400 },
      { name: "Bike Air Filter", price: 200 },
    ],
    Car: [
      { name: "Car Oil Filter", price: 350 },
      { name: "Car Brake Pads", price: 1200 },
      { name: "Car Air Filter", price: 500 },
    ],
    Truck: [
      { name: "Truck Oil Filter", price: 800 },
      { name: "Truck Brake Pads", price: 3000 },
      { name: "Truck Air Filter", price: 1200 },
    ],
  };

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredParts = Object.keys(spareParts).reduce((acc, category) => {
    const parts = spareParts[category].filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (parts.length) acc[category] = parts;
    return acc;
  }, {});

  // ✅ Fixed version — prevents circular JSON issue

const addToCart = (item) => {
  const cleanItem = {
    name: item.name || item.title || "Unknown", 
    price: item.price || 0,
    duration: item.duration || null,
    type: item.type || "unknown",
    label: item.label || "",
  };
  console.log("Adding to cart:", cleanItem);
  setCart((prev) => [...prev, cleanItem]);
};



  return (
     <div className="min-h-screen font-inter" style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>

    {/* Navbar */}
    <nav className="
  backdrop-blur-md px-10 py-4 flex justify-between items-center shadow-md sticky top-0 z-50
  bg-[#111a16]/95 text-[#cbd5c0]
  dark:bg-[#000000]/90 dark:text-gray-100
">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src={logo}
          alt="Logo"
          className="w-10 h-10 rounded-full border border-greenish"
        />
        <span className="text-greenish text-lg font-semibold tracking-wide">
          Advance Auto Spares
        </span>
      </div>

      {/* Nav Links */}
      <div className="flex gap-6 text-sm">
        <a href="#services" className="hover:text-greenish transition">Services</a>
        <a href="#gallery" className="hover:text-greenish transition">Gallery</a>
        <a href="#spareparts" className="hover:text-greenish transition">Spare Parts</a>
        <a href="#contact" className="hover:text-greenish transition">Contact</a>
        <Link to="/booking" className="hover:text-greenish transition">Book a Service</Link>
      </div>

      {/* RIGHT SIDE → THEME + CART */}
      <div className="flex items-center gap-4">

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="text-xl bg-white/10 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md shadow"
        >
          {themeMode === "light" ? "🌙" : "☀"}
        </button>

        {/* Cart Icon */}
        <Link to="/cart" className="relative text-greenish">
          <FaShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-greenish text-white text-xs rounded-full px-1">
              {cart.length}
            </span>
          )}
        </Link>

      </div>
    </nav>

    {/* ---- REST OF YOUR MAIN PAGE BELOW THIS ---- */}

      {/* Hero Section */}
      <header
  className="
    relative text-center py-24
    text-[#cbd5c0] dark:text-gray-200
    bg-gradient-to-b from-[#0d1513] via-[#0f1b17] to-[#0f1b17]
    dark:bg-gradient-to-b dark:from-[#0d1513] dark:via-[#0f1b17] dark:to-[#0f1b17]
  "
>
        <h1 className="text-5xl md:text-6xl font-semibold text-[#b5cbb0] mb-4 tracking-wide">
          Welcome to Advance Auto Spares and Services
        </h1>
        <p className="text-lg md:text-xl text-[#b8c1b0] opacity-90 mb-6">
          Expert car care, fast service, trusted results!
        </p>

        <div className="flex justify-center">
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search services or parts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-80 md:w-96 px-5 py-3 rounded-full text-gray-800 outline-none focus:ring-2 focus:ring-greenish shadow-md"
          />
        </div>
      </header>

      {/* Services Section */}
      <section
  id="services"
  className="
    py-24 text-center
    bg-[#f9faf9]
    dark:bg-[#0d1513]
  "
>
        <h2 className="text-5xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-4 tracking-tight">
             Our <span className="text-greenish dark:text-[#9fbfa8]">Services</span>
        </h2>
        <p className="text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
          We offer expert maintenance and fast solutions for every vehicle type.
        </p>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-10">
          {["Bike", "Car", "Truck"].map((cat) => (
            <button
  key={cat}
  onClick={() => setSelectedCategory(cat)}
  className={`
    px-6 py-2 rounded-full font-medium flex items-center gap-2
    transition-all duration-300
    
    ${
      selectedCategory === cat
        ? "bg-greenish text-white shadow-lg scale-105"
        : `
            bg-white text-gray-700 hover:bg-greenish/10
            dark:bg-[#0f1b17]/60 dark:text-[#dfe7e3] 
            dark:hover:bg-[#0f1b17]/80
          `
    }
  `}
>
  {cat === "Bike" && <FaMotorcycle className="text-xl" />}
  {cat === "Car" && <FaCar className="text-xl" />}
  {cat === "Truck" && <FaTruck className="text-xl" />}
  {cat}
</button>
          ))}
        </div>
        </section>

       
{/* Services Grid */}
<div
  className="
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 
  px-6 md:px-12 max-w-7xl mx-auto
  "
>
  {(selectedCategory === "Bike"
    ? [
        { name: "Bike Full Inspection", duration: "1 hour", price: 799, label: "Bike Service", type: "service" },
        { name: "Bike Engine Tune-Up", duration: "45 min", price: 599, label: "Bike Service", type: "service" },
        { name: "Bike Brake Adjustment", duration: "30 min", price: 399, label: "Bike Service", type: "service" },
      ]
    : selectedCategory === "Car"
    ? [
        { name: "Car Full Service", duration: "2 hours", price: 1999, label: "Car Service", type: "service" },
        { name: "Car Oil & Filter Change", duration: "1 hour", price: 999, label: "Car Service", type: "service" },
        { name: "Car Brake Pad Replacement", duration: "1.5 hours", price: 1299, label: "Car Service", type: "service" },
      ]
    : [
        { name: "Truck Engine Check", duration: "3 hours", price: 2999, label: "Truck Service", type: "service" },
        { name: "Truck Suspension Repair", duration: "4 hours", price: 3999, label: "Truck Service", type: "service" },
        { name: "Truck Oil Change", duration: "2 hours", price: 1799, label: "Truck Service", type: "service" },
      ]
  )

    .filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .map((s, i) => (
      <div
        key={i}
        className="
          group relative 
          bg-white/80 
          dark:bg-[#0f1b17]/80 
          backdrop-blur-xl 
          border border-gray-300 
          dark:border-[#1f2a28] 
          rounded-3xl 
          p-8 
          shadow-md 
          hover:shadow-2xl 
          hover:-translate-y-2
          transition-all duration-300 
          overflow-hidden
        "
      >
        {/* hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-greenish/10 via-transparent to-greenish/20 opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-500"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-4 flex flex-col items-center justify-center animate-float">
            <div className="text-greenish text-3xl mb-1">
              {selectedCategory === "Bike" && <FaMotorcycle />}
              {selectedCategory === "Car" && <FaCar />}
              {selectedCategory === "Truck" && <FaTruck />}
            </div>
            <span className="text-sm text-greenish font-medium">{s.label}</span>
          </div>

          <h4 className="text-xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-2">
            {s.name}
          </h4>

          <p className="text-gray-700 dark:text-gray-300 font-medium mb-2">
            Duration: {s.duration}
          </p>

          <p className="text-gray-700 dark:text-gray-200 font-semibold mb-4">
            ₹{s.price}
          </p>

          <button
            onClick={() => addToCart(s)}
            className="
              bg-greenish hover:bg-[#4c6550] 
              text-white px-6 py-2 rounded-full 
              text-sm font-medium 
              transition-transform transform 
              hover:scale-105 active:scale-95
            "
          >
            Add to Cart
          </button>
        </div>
      </div>
    ))}
</div>

      {/* Gallery */}
      <section
           id="gallery"
           className="
           py-24 text-center
           bg-gradient-to-b from-[#eef1ee] to-[#f9faf9]
           dark:bg-gradient-to-b dark:from-[#0d1513] dark:to-[#0f1b17]
  "
>
        <h2 className="text-5xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-4 tracking-tight">
             Our <span className="text-greenish dark:text-[#9fbfa8]">Gallery</span>
        </h2>
        <p className="text-gray-600 mb-14 text-lg max-w-2xl mx-auto">
          Take a look inside our workspace — where precision, speed, and care come together.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-12 max-w-7xl mx-auto">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={img}
                alt={`Workshop ${i + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111a16]/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-5 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-white text-lg font-semibold tracking-wide drop-shadow-md">
                  Workshop {i + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* ===================== REVIEWS / HAPPY CLIENTS ===================== */}
<section
  id="reviews"
  className="
    py-24 text-center
    bg-gradient-to-b from-[#f9faf9] to-[#eef1ee]
    dark:bg-gradient-to-b dark:from-[#0d1513] dark:to-[#0f1b17]
  "
>
  <h2 className="text-5xl font-semibold tracking-tight mb-4"
      style={{ color: "var(--text)" }}>
    Happy <span className="text-greenish">Clients</span>
  </h2>

  <p className="max-w-2xl mx-auto mb-14 text-lg text-gray-600 dark:text-gray-300">
    Genuine words from people who trusted our service
  </p>

  {/* 3 reviews row */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-12 max-w-7xl mx-auto">

    {/* REVIEW CARD 1 */}
    <div className="
      bg-white/60 dark:bg-[#111a16]/70 backdrop-blur-lg
      border border-gray-200 dark:border-gray-700
      rounded-3xl p-8 shadow-md hover:shadow-2xl
      transition-all duration-300
    ">
      <div className="flex justify-center mb-4">
        <span className="text-4xl"></span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 italic mb-6">
        "Amazing experience! Fast, professional and super clean work. Highly recommended!"
      </p>

      <div className="flex flex-col items-center">
        <img src="https://i.pravatar.cc/100?img=12"
             className="w-16 h-16 rounded-full mb-2 object-cover"
             alt="Client 1" />
        <h4 className="font-semibold text-[#111a16] dark:text-gray-200">
          Rohan Verma
        </h4>
        <span className="text-sm text-greenish">Car Detailing</span>
      </div>
    </div>

    {/* REVIEW CARD 2 */}
    <div className="
      bg-white/60 dark:bg-[#111a16]/70 backdrop-blur-lg
      border border-gray-200 dark:border-gray-700
      rounded-3xl p-8 shadow-md hover:shadow-2xl
      transition-all duration-300
    ">
      <div className="flex justify-center mb-4">
        <span className="text-4xl"></span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 italic mb-6">
        "Quick service and extremely polite staff. They fixed my car AC within hours!"
      </p>

      <div className="flex flex-col items-center">
        <img src="https://i.pravatar.cc/100?img=32"
             className="w-16 h-16 rounded-full mb-2 object-cover"
             alt="Client 2" />
        <h4 className="font-semibold text-[#111a16] dark:text-gray-200">
          Neha Singh
        </h4>
        <span className="text-sm text-greenish">AC & Electrical</span>
      </div>
    </div>

    {/* REVIEW CARD 3 */}
    <div className="
      bg-white/60 dark:bg-[#111a16]/70 backdrop-blur-lg
      border border-gray-200 dark:border-gray-700
      rounded-3xl p-8 shadow-md hover:shadow-2xl
      transition-all duration-300
    ">
      <div className="flex justify-center mb-4">
        <span className="text-4xl"></span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 italic mb-6">
        "Best service center in the area. Honest pricing and top quality work!"
      </p>

      <div className="flex flex-col items-center">
        <img src="https://i.pravatar.cc/100?img=56"
             className="w-16 h-16 rounded-full mb-2 object-cover"
             alt="Client 3" />
        <h4 className="font-semibold text-[#111a16] dark:text-gray-200">
          Akash Sharma
        </h4>
        <span className="text-sm text-greenish">Full Service</span>
      </div>
    </div>

  </div>
</section>

      {/* Spare Parts */}
      <section
        id="spareparts"
        className="
          py-24 text-center
          bg-gradient-to-b from-[#f9faf9] to-[#eef1ee]
          dark:bg-gradient-to-b dark:from-[#0d1513] dark:to-[#0f1b17]
        "
      >
        <h2 className="text-5xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-4 tracking-tight">
          Spare <span className="text-greenish dark:text-[#9fbfa8]">Parts</span> Catalog
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-12 text-lg max-w-2xl mx-auto">
          Quality, durability, and precision — find the right parts for your vehicle.
        </p>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-10">
          {["Bike", "Car", "Truck"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === cat
                  ? "bg-greenish text-white shadow-lg scale-105"
                  : "bg-white dark:bg-[#0f1b17] text-gray-700 dark:text-gray-200 hover:bg-greenish/10"
              }`}
            >
              {cat === "Bike" && <FaMotorcycle className="text-xl" />}
              {cat === "Car" && <FaCar className="text-xl" />}
              {cat === "Truck" && <FaTruck className="text-xl" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Parts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12 max-w-7xl mx-auto">
          {(searchQuery ? Object.keys(filteredParts) : [selectedCategory]).map((cat) =>
            (filteredParts[cat] || spareParts[cat]).map((part, i) => (
              <div
                key={i}
                className="
                  group relative
                  bg-white/80 dark:bg-[#0f1b17]/80
                  backdrop-blur-xl border border-gray-300 dark:border-[#1f2a28]
                  rounded-3xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2
                  transition-all duration-300 overflow-hidden
                "
              >
                <div className="absolute inset-0 bg-gradient-to-br from-greenish/10 via-transparent to-greenish/20 opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-500" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-4 flex flex-col items-center justify-center animate-float">
                    {selectedCategory === "Bike" && (
                      <>
                        <FaMotorcycle className="text-greenish text-3xl mb-1" />
                        <span className="text-sm text-greenish font-medium tracking-wide">Bike Parts</span>
                      </>
                    )}
                    {selectedCategory === "Car" && (
                      <>
                        <FaCar className="text-greenish text-3xl mb-1" />
                        <span className="text-sm text-greenish font-medium tracking-wide">Car Parts</span>
                      </>
                    )}
                    {selectedCategory === "Truck" && (
                      <>
                        <FaTruck className="text-greenish text-3xl mb-1" />
                        <span className="text-sm text-greenish font-medium tracking-wide">Truck Parts</span>
                      </>
                    )}
                  </div>

                  <h4 className="text-xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-2">{part.name}</h4>
                  <p className="text-gray-700 dark:text-gray-300 font-medium mb-4">Price: ₹{part.price}</p>
                  <button
                    onClick={() => addToCart({ ...part, type: "part" })}
                    className="bg-greenish hover:bg-[#4c6550] text-white px-6 py-2 rounded-full text-sm font-medium transition-transform transform hover:scale-105 active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact Section (Map left, form right) */}
      <section id="contact" className="py-20 bg-[#111a16] text-[#cbd5c0] dark:bg-[#0d1513] dark:text-[#dfe7e3]">
        <h2 className="text-4xl font-semibold mb-14 text-center text-[#b5cbb0]">Contact Us</h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 px-6">
          {/* LEFT — MAP */}
          <div className="w-full">
            <h3 className="text-2xl font-semibold mb-4 text-[#b5cbb0]">Visit Us!</h3>
            <div className="rounded-3xl overflow-hidden shadow-xl border border-greenish/20">
              <iframe
                title="Workshop Location"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                className="rounded-3xl"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.292772506628!2d85.92250747535119!3d26.71643037676961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec544a5d4e5b7b%3A0xf33c7be0d05d39b!2sMithila%20Municipality%20Dhalkewar-6%2C%20Janakpur!5e0!3m2!1sen!2snp!4v1731667200000"
              />
            </div>
          </div>

          {/* RIGHT — INFO + FORM */}
          <div className="flex flex-col justify-center w-full">
            <div className="space-y-2 text-lg mb-6">
              <p><strong>Phone:</strong> +977-980345099, +977-9851254675</p>
              <p><strong>Email:</strong> advance.janakpur@gmail.com</p>
              <p><strong>Address:</strong> Mithila Municipality, Dhalkewar-6 (Janakpur)</p>
            </div>

            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded-md text-gray-900 focus:ring-2 focus:ring-greenish outline-none" required />
              <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-md text-gray-900 focus:ring-2 focus:ring-greenish outline-none" required />
              <textarea placeholder="Your Message" rows={5} className="w-full px-4 py-2 rounded-md text-gray-900 focus:ring-2 focus:ring-greenish outline-none" required />
              <button type="submit" className="bg-greenish text-white px-6 py-2 rounded-lg hover:bg-[#4b6550] transition">Send Message</button>
            </form>
          </div>
        </div>
      </section>
      {/* <Footer /> */}

    </div>
  );
}

function CartPage({ cart, setCart }) {
  const navigate = useNavigate();
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  const handleSaveCart = async () => {
    if (!cart.length) return alert("Nothing to save — your cart is empty!");

    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });

      const data = await res.json();
      if (res.ok) {
        alert(`Cart saved to DB! ID: ${data.id}`);
      } else {
        alert("Failed to save cart: " + data.message);
      }
    } catch (err) {
      alert("Error saving cart to database.");
      console.error(err);
    }
  };

  const handleCheckout = () => {
  if (!cart.length) return alert("Your cart is empty!");
  
  // Redirect to Checkout Page
  navigate("/checkout");
};

  return (
    <div
      className="
        min-h-screen 
        bg-gradient-to-b from-[#f9faf9] to-[#eef1ee]
        dark:bg-gradient-to-b dark:from-[#0d1513] dark:to-[#0f1b17]
        pb-20
      "
    >
      {/* Navbar */}
      <nav
        className="
          backdrop-blur-md px-10 py-4 shadow-md sticky top-0 z-50
          bg-[#111a16]/90 dark:bg-[#000000]/80 text-[#cbd5c0]
        "
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-greenish hover:text-white transition-all duration-300"
        >
          <FaHome size={26} />
          <span className="font-medium hidden sm:block text-white/80">
            Back to Home
          </span>
        </Link>
      </nav>

      {/* Title */}
      <h2
  className="
    text-4xl font-semibold text-center tracking-wide mt-10 mb-10
    text-[#111a16] dark:text-[#dfe7e3]
  "
   >
  Your <span className="text-greenish">Cart</span>
  </h2>

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-12">
          <div className="p-6 rounded-full bg-greenish/10 mb-4 shadow-md">
            <FaShoppingCart className="text-greenish text-6xl opacity-90" />
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Your cart is empty.
          </p>
        </div>
      ) : (
        <>
          {/* CART GRID */}
          <div
            className="
              grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
              gap-10 
              px-6 md:px-12 max-w-7xl mx-auto 
              justify-items-center
            "
          >
            {cart.map((item, i) => (
              <div
                key={i}
                className="
                  group relative 
                  bg-white/80 dark:bg-[#0f1b17]/80 
                  backdrop-blur-xl 
                  border border-gray-300 dark:border-[#1f2a28] 
                  rounded-3xl p-8 shadow-md 
                  hover:shadow-2xl hover:-translate-y-2
                  transition-all duration-500
                  w-full max-w-sm
                "
              >
                {/* Hover Glow */}
                <div
                  className="
                    absolute inset-0 bg-gradient-to-br from-greenish/10 
                    via-transparent to-greenish/20 opacity-0 
                    group-hover:opacity-100 blur-xl 
                    transition-all duration-500
                  "
                ></div>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-4 p-4 rounded-full bg-greenish/10 shadow-sm">
                    {item.type === "service" ? (
                      <FaCar className="text-greenish text-3xl" />
                    ) : (
                      <FaShoppingCart className="text-greenish text-3xl" />
                    )}
                  </div>

                  <h4 className="text-xl font-semibold text-[#111a16] dark:text-[#dfe7e3] mb-2 text-center">
                    {item.title || item.name}
                  </h4>

                  <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">
                    Type: {item.type}
                  </p>
                  <p className="text-gray-700 dark:text-gray-200 font-semibold mb-4">
                    Price: ₹{item.price}
                  </p>

                  <button
                    onClick={() => removeFromCart(i)}
                    className="
                      bg-red-500 hover:bg-red-600 text-white 
                      px-5 py-2 rounded-full 
                      text-sm font-medium shadow-sm
                      transition-transform transform 
                      hover:scale-105 active:scale-95
                    "
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL PRICE */}
          <div className="text-xl font-semibold text-center mt-12 mb-4 text-[#111a16] dark:text-[#dfe7e3]">
            Total: ₹{total}
          </div>

          {/* BUTTONS */}
          <div className="flex justify-center gap-6 mt-6">
            <button
              onClick={handleSaveCart}
              className="
                bg-greenish hover:bg-[#4c6550] 
                text-white px-8 py-3 rounded-full 
                text-sm font-medium
                transition-transform transform 
                hover:scale-105 active:scale-95 shadow-md
              "
            >
              Save Cart
            </button>

            <button
              onClick={handleCheckout}
              className="
                bg-[#1e2723] hover:bg-[#111a16] 
                text-white px-8 py-3 rounded-full 
                text-sm font-medium
                transition-transform transform 
                hover:scale-105 active:scale-95 shadow-md
              "
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
// ----------------- APP ROUTES -----------------
function App() {
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("savedCart")) || []
  );
  const [searchQuery, setSearchQuery] = useState("");

  // THEME STATE
  const [themeMode, setThemeMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  // initialize theme on load
  useEffect(() => {
    initTheme();
  }, []);

  // toggle function
  const toggleTheme = () => {
    const next = themeMode === "light" ? "dark" : "light";
    setThemeMode(next);
    setTheme(next);
  };

  // Save cart
  useEffect(() => {
  localStorage.setItem("savedCart", JSON.stringify(cart));
}, [cart]);

return (
 <Router>
  <Routes>

    <Route element={<Layout />}>
      <Route
        path="/"
        element={
          <MainPage
            cart={cart}
            setCart={setCart}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            themeMode={themeMode}
            toggleTheme={toggleTheme}
          />
        }
      />

      <Route path="/booking" element={<BookingPage />} />
       <Route
         path="/cart"
         element={<CartPage cart={cart} setCart={setCart} />}
/>
      <Route path="/checkout" element={<CheckoutPage cart={cart} setCart={setCart} />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/cart" element={<CartPage />} />
    </Route>

  </Routes>
</Router>
);
}
export default App;

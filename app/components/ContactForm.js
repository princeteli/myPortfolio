import React, { useState } from "react";
import emailjs from '@emailjs/browser';


const ContactForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    'service_ixq7jwv',    // replace with your Service ID
    'template_2vbv0bs',   // replace with your Template ID
    formData,             // form data object
    'Eb0wcVad2n4hT7Fpn'     // replace with your Public Key
  )
  .then((result) => {
    console.log('Email sent:', result.text);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", phone: "", message: "" });
    onClose();
  })
  .catch((error) => {
    console.log('Email error:', error.text);
    alert("Failed to send message. Try again.");
  });
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-11/12 sm:w-96 relative">
        <button
          className="absolute top-3 right-3 text-gray-200 hover:text-gray-200 dark:hover:text-white"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold mb-4 text-center">Contact Me</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="border rounded-lg text-white text-[3vh] font-semibold px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="border rounded-lg text-[3vh] font-semibold px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="border text-[3vh] font-semibold rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="4"
            className="border text-[3vh] font-semibold rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-[3vh] font-semibold text-white py-2 rounded-lg  hover:bg-blue-200 hover:text-black transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;

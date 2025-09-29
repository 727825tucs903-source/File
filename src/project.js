import React, { useState } from "react";
import "./Medical.css";

function Medical() {
  const [section, setSection] = useState("home");

  const diseases = [
    {
      name: "Headache",
      medicine: "Ibuprofen",
      img: "https://cdn-icons-png.flaticon.com/512/2966/2966488.png",
    },
    {
      name: "Stomach Ache",
      medicine: "Antacid",
      img: "https://cdn-icons-png.flaticon.com/512/3003/3003989.png",
    },
    {
      name: "Allergy",
      medicine: "Antihistamine",
      img: "https://cdn-icons-png.flaticon.com/512/4320/4320347.png",
    },
  ];

  const doctors = [
    {
      name: "Dr. vijay",
      specialty: "Neurologist",
      img: "https://static.thenounproject.com/png/22779-512.png",  // public URL
    },
    {
      name: "Dr. Dhanush",
      specialty: "Gynecologist",
      img: "https://cdn-icons-png.flaticon.com/512/4320/4320361.png",
    },
    {
      name: "Dr. Vijay",
      specialty: "General Physician",
      img: "https://cdn-icons-png.flaticon.com/512/4320/4320363.png",
    },
    {
      name: "Dr. Surya",
      specialty: "Dentist",
      img: "https://cdn-icons-png.flaticon.com/512/4320/4320365.png",
    },
  ];

  return (
    <div className="medical-container">
      <header>
        <h1>CarePlus Medical Center</h1>
        <nav>
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("doctors")}>Doctors</button>
          <button onClick={() => setSection("services")}>Services</button>
          <button onClick={() => setSection("contact")}>Contact</button>
        </nav>
      </header>

      <main>
        {section === "home" && (
          <div className="home-section">
            <h2>Welcome to CarePlus</h2>
            <p>
              We provide world-class healthcare solutions with compassion and dedication.
            </p>

            <section className="diseases">
              <h3>Common Conditions & Medicines</h3>
              <div className="disease-list">
                {diseases.map((item, idx) => (
                  <div key={idx} className="disease-card">
                    <img src={item.img} alt={item.name} />
                    <h4>{item.name}</h4>
                    <p>{item.medicine}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {section === "doctors" && (
          <div className="doctors-section">
            <h2>Meet Our Doctors</h2>
            <div className="doctor-grid">
              {doctors.map((doc, idx) => (
                <div key={idx} className="doctor-card">
                  <img src={doc.img} alt={doc.name} />
                  <div className="doctor-info">
                    <h4>{doc.name}</h4>
                    <p>{doc.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "services" && (
          <div className="services-section">
            <h2>Our Services</h2>
            <ul>
              <li>Specialist Consultations</li>
              <li>Diagnostic Imaging</li>
              <li>24/7 Emergency Support</li>
              <li>Pharmacy & Lab Tests</li>
            </ul>
          </div>
        )}

        {section === "contact" && (
          <div className="contact-section">
            <h2>Contact Us</h2>
            <p>Email: support@careplus.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Address: 45 Wellness Avenue, Metro City, India</p>
          </div>
        )}
      </main>

      <footer>© 2025 CarePlus Medical Center. All rights reserved.</footer>
    </div>
  );
}

export default Medical;

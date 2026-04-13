



// import React, { useState } from 'react';
// import { FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

// function Contact({ mode }) {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     // Simulate form submission
//     setTimeout(() => {
//       alert('Thank you for your message! We\'ll get back to you soon.');
//       setFormData({ name: '', email: '', subject: '', message: '' });
//       setIsSubmitting(false);
//     }, 2000);
//   };

//   const contactMethods = [
//     {
//       icon: <FaPhone className="text-success" size={24} />,
//       title: "Call Us",
//       description: "Available 24/7 for urgent matters",
//       action: "Call Now",
//       link: "tel:+923161103616",
//       color: "primary"
//     },
//     {
//       icon: <FaEnvelope className="text-success" size={24} />,
//       title: "Email Us",
//       description: "Get response within 24 hours",
//       action: "Email Now",
//       link: "mailto:ameetdhera@gmail.com",
//       color: "success"
//     },
//     {
//       icon: <FaInstagram className="text-success" size={24} />,
//       title: "Instagram",
//       description: "Follow for latest updates",
//       action: "@ameet_kumar12",
//       link: "https://www.instagram.com/ameet_kumar12/",
//       color: "danger"
//     },
//     {
//       icon: <FaWhatsapp className="text-success" size={24} />,
//       title: "WhatsApp",
//       description: "Quick chat support",
//       action: "Chat Now",
//       link: "https://wa.me/923161103616",
//       color: "success"
//     }
//   ];

//   return (
//     <div className={`${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`} style={{ minHeight: '100vh' }}>
//       {/* Hero Section */}
//       <div className="container-fluid px-0">
//         <div className="row g-0">
//           <div className="col-12">
//             <div 
//               className="position-relative overflow-hidden"
//               style={{ height: '400px' }}
//             >
//               <img
//                 src="/123.jpg"
//                 alt="Contact Banner"
//                 className="w-100 h-100"
//                 style={{ objectFit: 'cover', filter: 'brightness(0.7)' }}
//               />
//               <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
//                 <h1 className="display-4 fw-bold mb-3">Get in Touch</h1>
//                 <p className="lead mb-0">
//                   We're here to help and answer any questions you might have
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container py-5">
//         {/* Contact Methods */}
//         <div className="row g-4 mb-5">
//           {contactMethods.map((method, index) => (
//             <div key={index} className="col-lg-3 col-md-6">
//               <div 
//                 className={`rounded p-4 h-100 text-center shadow-sm transition-all ${
//                   mode 
//                     ? 'bg-white text-dark border border-2' 
//                     : 'bg-dark text-light border border-success'
//                 }`}
//                 style={{
//                   transition: 'all 0.3s ease',
//                   cursor: 'pointer'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = 'translateY(-5px)';
//                   e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = 'translateY(0)';
//                   e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
//                 }}
//               >
//                 <div className="mb-3">{method.icon}</div>
//                 <h5 className="fw-bold mb-2">{method.title}</h5>
//                 <p className="small text-muted mb-3">{method.description}</p>
//                 <a 
//                   href={method.link} 
//                   target="_blank" 
//                   rel="noopener noreferrer"
//                   className="btn btn-outline-success btn-sm"
//                 >
//                   {method.action}
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Contact Form & Map Section */}
//         <div className="row g-5">
//           {/* Contact Form */}
//           <div className="col-lg-6">
//             <div className={`p-4 rounded shadow-sm h-100 ${
//               mode ? 'bg-white border' : 'bg-dark border border-success'
//             }`}>
//               <h3 className="mb-4 text-success fw-bold">
//                 <FaPaperPlane className="me-2" />
//                 Send us a Message
//               </h3>
//               <form onSubmit={handleSubmit}>
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
//                     <input
//                       type="text"
//                       className={`form-control ${
//                         mode ? 'bg-light' : 'bg-dark text-light'
//                       }`}
//                       id="name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="col-md-6">
//                     <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
//                     <input
//                       type="email"
//                       className={`form-control ${
//                         mode ? 'bg-light' : 'bg-dark text-light'
//                       }`}
//                       id="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="col-12">
//                     <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
//                     <input
//                       type="text"
//                       className={`form-control ${
//                         mode ? 'bg-light' : 'bg-dark text-light'
//                       }`}
//                       id="subject"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="col-12">
//                     <label htmlFor="message" className="form-label fw-semibold">Message</label>
//                     <textarea
//                       className={`form-control ${
//                         mode ? 'bg-light' : 'bg-dark text-light'
//                       }`}
//                       id="message"
//                       name="message"
//                       rows="5"
//                       value={formData.message}
//                       onChange={handleChange}
//                       required
//                     ></textarea>
//                   </div>
//                   <div className="col-12">
//                     <button
//                       type="submit"
//                       className="btn btn-success px-4 py-2"
//                       disabled={isSubmitting}
//                     >
//                       {isSubmitting ? (
//                         <>
//                           <span className="spinner-border spinner-border-sm me-2" />
//                           Sending...
//                         </>
//                       ) : (
//                         <>
//                           <FaPaperPlane className="me-2" />
//                           Send Message
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>

//           {/* Map Section */}
//           <div className="col-lg-6">
//             <div className={`p-4 rounded shadow-sm h-100 ${
//               mode ? 'bg-white border' : 'bg-dark border border-success'
//             }`}>
//               <h3 className="mb-4 text-success fw-bold">
//                 <FaMapMarkerAlt className="me-2" />
//                 Our Location
//               </h3>
//               <p className="mb-3">
//                 Visit our headquarters in Karachi, Pakistan. We're always happy to meet our readers and partners.
//               </p>
//               <div className="rounded overflow-hidden shadow">
//                 <iframe
//                   title="Google Map"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.9939451867!2d67.00110147441055!3d24.86073434617021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e0b0ba5f8b1%3A0x66f3b1a7b69018d3!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1720499870513!5m2!1sen!2s"
//                   style={{ border: 0, width: '100%', height: '300px' }}
//                   allowFullScreen
//                   loading="lazy"
//                 ></iframe>
//               </div>
//               <div className="mt-3">
//                 <h6 className="fw-bold">NewsPulse Headquarters</h6>
//                 <p className="mb-1">Karachi, Pakistan</p>
//                 <p className="mb-1 text-muted">Open: Mon-Fri, 9:00 AM - 6:00 PM</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Footer */}
//       <footer className={`mt-5 py-5 ${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-lg-6 mb-4 mb-lg-0">
//               <h5 className="fw-bold text-success mb-3">NewsPulse</h5>
//               <p className="mb-3">
//                 Delivering trusted news and stories that matter. Stay informed with our comprehensive coverage of global events.
//               </p>
//               <div className="d-flex gap-3">
//                 {['facebook', 'youtube', 'instagram', 'tiktok', 'linkedin'].map((social, index) => (
//                   <a
//                     key={index}
//                     href="#"
//                     className={`btn btn-outline-success btn-sm rounded-circle d-flex align-items-center justify-content-center`}
//                     style={{ width: '40px', height: '40px' }}
//                   >
//                     <i className={`bi bi-${social}`}></i>
//                   </a>
//                 ))}
//               </div>
//             </div>
//             <div className="col-lg-3 col-6">
//               <h6 className="fw-bold mb-3">Quick Links</h6>
//               <ul className="list-unstyled">
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">Home</a></li>
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">About</a></li>
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">News</a></li>
//                 <li><a href="#" className="text-decoration-none text-success">Contact</a></li>
//               </ul>
//             </div>
//             <div className="col-lg-3 col-6">
//               <h6 className="fw-bold mb-3">Categories</h6>
//               <ul className="list-unstyled">
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">Technology</a></li>
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">Business</a></li>
//                 <li className="mb-2"><a href="#" className="text-decoration-none text-success">Sports</a></li>
//                 <li><a href="#" className="text-decoration-none text-success">Health</a></li>
//               </ul>
//             </div>
//           </div>
//           <hr className="my-4" />
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <p className="mb-0 small">
//                 © 2025 <strong className="text-success">NewsPulse</strong>. All rights reserved.
//               </p>
//             </div>
//             <div className="col-md-6 text-md-end">
//               <div className="d-flex justify-content-md-end gap-3">
//                 <a href="#" className="text-decoration-none text-success small">Privacy Policy</a>
//                 <a href="#" className="text-decoration-none text-success small">Terms of Service</a>
//                 <a href="#" className="text-decoration-none text-success small">Cookie Policy</a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default Contact;
import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

function Contact({ mode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // WhatsApp Number (without + sign)
    const phoneNumber = "923161103616";
    
    // Format message for WhatsApp
    const whatsappMessage = `*New Contact Form Submission*%0A%0A
*Name:* ${formData.name}%0A
*Email:* ${formData.email}%0A
*Subject:* ${formData.subject}%0A
*Message:* ${formData.message}%0A%0A
*Sent from:* NewsPulse Contact Form`;

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Show success message
    alert('Thank you! You will be redirected to WhatsApp to send your message.');
    
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: <FaPhone className="text-success" size={24} />,
      title: "Call Us",
      description: "Available 24/7 for urgent matters",
      action: "Call Now",
      link: "tel:+923161103616",
      color: "primary"
    },
    {
      icon: <FaEnvelope className="text-success" size={24} />,
      title: "Email Us",
      description: "Get response within 24 hours",
      action: "Email Now",
      link: "mailto:amishdhera@gmail.com",
      color: "success"
    },
    {
      icon: <FaInstagram className="text-success" size={24} />,
      title: "Instagram",
      description: "Follow for latest updates",
      action: "@ameet_kumar12",
      link: "https://www.instagram.com/ameet_kumar12/",
      color: "danger"
    },
    {
      icon: <FaWhatsapp className="text-success" size={24} />,
      title: "WhatsApp",
      description: "Quick chat support",
      action: "Chat Now",
      link: "https://wa.me/923161103616",
      color: "success"
    }
  ];

  return (
    <div className={`${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`} style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-12">
            <div 
              className="position-relative overflow-hidden"
              style={{ height: '400px' }}
            >
              <img
                src="/123.jpg"
                alt="Contact Banner"
                className="w-100 h-100"
                style={{ objectFit: 'cover', filter: 'brightness(0.7)' }}
              />
              <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
                <h1 className="display-4 fw-bold mb-3">Get in Touch</h1>
                <p className="lead mb-0">
                  We're here to help and answer any questions you might have
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Contact Methods */}
        <div className="row g-4 mb-5">
          {contactMethods.map((method, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div 
                className={`rounded p-4 h-100 text-center shadow-sm transition-all ${
                  mode 
                    ? 'bg-white text-dark border border-2' 
                    : 'bg-dark text-light border border-success'
                }`}
                style={{
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}
              >
                <div className="mb-3">{method.icon}</div>
                <h5 className="fw-bold mb-2">{method.title}</h5>
                <p className="small text-muted mb-3">{method.description}</p>
                <a 
                  href={method.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-success btn-sm"
                >
                  {method.action}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form & Map Section */}
        <div className="row g-5">
          {/* Contact Form - Now sends to WhatsApp */}
          <div className="col-lg-6">
            <div className={`p-4 rounded shadow-sm h-100 ${
              mode ? 'bg-white border' : 'bg-dark border border-success'
            }`}>
              <div className="text-center mb-4">
                <FaWhatsapp className="text-success" size={40} />
                <h3 className="mt-2 text-success fw-bold">Send via WhatsApp</h3>
                <p className="text-muted small">Fill the form and send directly to our WhatsApp</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className={`form-control ${
                        mode ? 'bg-light' : 'bg-dark text-light'
                      }`}
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                    <input
                      type="email"
                      className={`form-control ${
                        mode ? 'bg-light' : 'bg-dark text-light'
                      }`}
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                    <input
                      type="text"
                      className={`form-control ${
                        mode ? 'bg-light' : 'bg-dark text-light'
                      }`}
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this regarding?"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label fw-semibold">Message</label>
                    <textarea
                      className={`form-control ${
                        mode ? 'bg-light' : 'bg-dark text-light'
                      }`}
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Type your message here..."
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-success w-100 py-2"
                      disabled={isSubmitting}
                      style={{ fontSize: '1.1rem' }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Preparing WhatsApp...
                        </>
                      ) : (
                        <>
                          <FaWhatsapp className="me-2" size={20} />
                          Send via WhatsApp
                        </>
                      )}
                    </button>
                    <small className="text-muted d-block text-center mt-2">
                      Clicking send will open WhatsApp with your message
                    </small>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="col-lg-6">
            <div className={`p-4 rounded shadow-sm h-100 ${
              mode ? 'bg-white border' : 'bg-dark border border-success'
            }`}>
              <h3 className="mb-4 text-success fw-bold">
                <FaMapMarkerAlt className="me-2" />
                Our Location
              </h3>
              <p className="mb-3">
                Visit our headquarters in Karachi, Pakistan. We're always happy to meet our readers and partners.
              </p>
              <div className="rounded overflow-hidden shadow">
                <iframe
                  title="Google Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.9939451867!2d67.00110147441055!3d24.86073434617021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e0b0ba5f8b1%3A0x66f3b1a7b69018d3!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1720499870513!5m2!1sen!2s"
                  style={{ border: 0, width: '100%', height: '300px' }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
              <div className="mt-3">
                <h6 className="fw-bold">NewsPulse Headquarters</h6>
                <p className="mb-1">Karachi, Pakistan</p>
                <p className="mb-1 text-muted">Open: Mon-Fri, 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`mt-5 py-5 ${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h5 className="fw-bold text-success mb-3">NewsPulse</h5>
              <p className="mb-3">
                Delivering trusted news and stories that matter. Stay informed with our comprehensive coverage of global events.
              </p>
              <div className="d-flex gap-3">
                <a 
                  href="https://wa.me/923161103616" 
                  target="_blank"
                  className="btn btn-success btn-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '40px', height: '40px' }}
                >
                  <FaWhatsapp />
                </a>
                <a 
                  href="https://www.instagram.com/ameet_kumar12/" 
                  target="_blank"
                  className="btn btn-outline-success btn-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '40px', height: '40px' }}
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">Home</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">About</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">News</a></li>
                <li><a href="#" className="text-decoration-none text-success">Contact</a></li>
              </ul>
            </div>
            <div className="col-lg-3 col-6">
              <h6 className="fw-bold mb-3">Categories</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">Technology</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">Business</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-success">Sports</a></li>
                <li><a href="#" className="text-decoration-none text-success">Health</a></li>
              </ul>
            </div>
          </div>
          <hr className="my-4" />
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0 small">
                © 2025 <strong className="text-success">NewsPulse</strong>. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="d-flex justify-content-md-end gap-3">
                <a href="#" className="text-decoration-none text-success small">Privacy Policy</a>
                <a href="#" className="text-decoration-none text-success small">Terms of Service</a>
                <a href="#" className="text-decoration-none text-success small">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Contact;



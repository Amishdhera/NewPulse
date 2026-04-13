
// import React from 'react';
// import { FaBullseye, FaUsers, FaAward, FaGlobe, FaPhone, FaEnvelope } from 'react-icons/fa';

// function About({ mode }) {
//   const teamMembers = [
// {
//   name: "Ameet Kumar Dhera",
//   role: "Chief Editor & Founder (NewsPulse)",
//   profession: "Full Stack Developer",
//   image: "/ameet (1).png",
//   bio: "Leading our editorial team with 8+ years of journalism experience",
//   portfolio: "https://amishdhera.github.io/Ameet/"
// },
//     {
//       name: "Ashir Khan",
//       role: "Political Analyst",
//       image: "/ashir.webp",
//       bio: "Expert in political commentary and international relations",
//       // portfolio: "https://amishdhera.github.io/Appportfolio/"
//     },
//     {
//       name: "Wahab Khan",
//       role: "Sports Correspondent",
//       image: "/wahab khan.jpg",
//       bio: "Covering major sporting events with in-depth analysis",
//       // portfolio: "https://amishdhera.github.io/Appportfolio/"
//     },
//     {
//       name: "Ali",
//       role: "Tech Journalist",
//       image: "/Ali.jpg",
//       bio: "Breaking down complex tech trends for everyday readers",
//       // portfolio: "https://amishdhera.github.io/Appportfolio/"
//     }
//   ];

//   const stats = [
//     { number: "50K+", label: "Daily Readers", icon: <FaUsers /> },
//     { number: "100+", label: "Countries", icon: <FaGlobe /> },
//     { number: "24/7", label: "News Coverage", icon: <FaAward /> },
//     { number: "2018", label: "Founded", icon: <FaBullseye /> }
//   ];

//   return (
//     <div className={`${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
//       {/* Hero Section */}
//       <div className="position-relative overflow-hidden">
//         <div 
//           className="position-relative"
//           style={{ height: '60vh', minHeight: '500px' }}
//         >
//           <img
//             src="/Poster.png"
//             className="w-100 h-100"
//             style={{ objectFit: 'cover', filter: 'brightness(0.6)' }}
//             alt="News Banner"
//           />
//           <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
//             <h1 className="display-3 fw-bold mb-3">About NewsPulse</h1>
//             <p className="lead mb-4" style={{ maxWidth: '600px' }}>
//               Trusted journalism that empowers, informs, and inspires millions worldwide
//             </p>
//             <div className="d-flex gap-3 justify-content-center flex-wrap">
//               <a href="#mission" className="btn btn-success btn-lg px-4">Our Mission</a>
//               <a href="#team" className="btn btn-outline-light btn-lg px-4">Meet the Team</a>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container py-5">
//         {/* Stats Section */}
//         <div className="row g-4 mb-5">
//           {stats.map((stat, index) => (
//             <div key={index} className="col-lg-3 col-md-6">
//               <div className={`text-center p-4 rounded ${
//                 mode ? 'bg-white shadow-sm' : 'bg-dark border border-success'
//               }`}>
//                 <div className="text-success mb-3" style={{ fontSize: '2rem' }}>
//                   {stat.icon}
//                 </div>
//                 <h3 className="fw-bold text-success mb-2">{stat.number}</h3>
//                 <p className="mb-0 fw-semibold">{stat.label}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Mission Section */}
//         <div id="mission" className="row align-items-center mb-5">
//           <div className="col-lg-6">
//             <h2 className="display-5 fw-bold mb-4">
//               Our <span className="text-success">Mission</span>
//             </h2>
//             <p className="lead mb-4">
//               We believe informed citizens build stronger societies. Our mission is to provide
//               trusted, well-researched, and compelling journalism across every category.
//             </p>
//             <div className="row g-3">
//               <div className="col-12">
//                 <h5 className="fw-bold text-success mb-3">
//                   <FaBullseye className="me-2" />
//                   What We Stand For
//                 </h5>
//                 <ul className="list-unstyled">
//                   <li className="mb-2">✅ Truth and accuracy above all</li>
//                   <li className="mb-2">✅ Unbiased and balanced reporting</li>
//                   <li className="mb-2">✅ Innovation in digital storytelling</li>
//                   <li>✅ Community engagement and impact</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <div className="col-lg-6">
//             <div className={`p-4 rounded ${
//               mode ? 'bg-white shadow' : 'bg-dark border border-success'
//             }`}>
//               <h4 className="fw-bold text-success mb-3">Our Values</h4>
//               <div className="row g-3">
//                 <div className="col-md-6">
//                   <div className="text-center p-3">
//                     <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🎯</div>
//                     <h6 className="fw-bold">Accuracy</h6>
//                     <small className="text-muted">Fact-checked content</small>
//                   </div>
//                 </div>
//                 <div className="col-md-6">
//                   <div className="text-center p-3">
//                     <div className="text-success mb-2" style={{ fontSize: '2rem' }}>⚡</div>
//                     <h6 className="fw-bold">Speed</h6>
//                     <small className="text-muted">Real-time updates</small>
//                   </div>
//                 </div>
//                 <div className="col-md-6">
//                   <div className="text-center p-3">
//                     <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🔍</div>
//                     <h6 className="fw-bold">Depth</h6>
//                     <small className="text-muted">In-depth analysis</small>
//                   </div>
//                 </div>
//                 <div className="col-md-6">
//                   <div className="text-center p-3">
//                     <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🌍</div>
//                     <h6 className="fw-bold">Global</h6>
//                     <small className="text-muted">Worldwide coverage</small>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Team Section */}
//         <div id="team" className="mb-5">
//           <div className="text-center mb-5">
//             <h2 className="display-5 fw-bold mb-3">Meet Our Team</h2>
//             <p className="lead">
//               Dedicated professionals committed to delivering exceptional journalism
//             </p>
//           </div>
//           <div className="row g-4">
//             {teamMembers.map((member, index) => (
//               <div key={index} className="col-lg-3 col-md-6">
//                 <div className={`text-center p-4 rounded h-100 ${
//                   mode ? 'bg-white shadow-sm' : 'bg-dark border border-success'
//                 }`}
//                 style={{ transition: 'all 0.3s ease' }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = 'translateY(-5px)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = 'translateY(0)';
//                 }}>
//                   <div className="position-relative d-inline-block mb-3">
//                     <div className="border border-3 border-success rounded-circle p-2">
//                       <img
//                         src={member.image}
//                         className="rounded-circle shadow"
//                         style={{ width: '120px', height: '120px', objectFit: 'cover' }}
//                         alt={member.name}
//                       />
                      
//                     </div>
//                   </div>
//                   <h5 className="fw-bold mb-2">
//                     <a
//                       href={member.portfolio}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-decoration-none text-success"
//                     >
//                       {member.name}
//                     </a>
//                   </h5>
//                    <p className="text-success fw-semibold mb-2">{member.profession}</p>
//                   <p className="text-success fw-semibold mb-2">{member.role}</p>
//                   <p className="small text-muted mb-3">{member.bio}</p>
                 
//                   <a
//   href="https://www.linkedin.com/in/ameet-kumar-dhera"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="btn btn-outline-success btn-sm"
// >
//   View Profile
// </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className={`text-center p-5 rounded ${
//           mode ? 'bg-success text-white' : 'bg-dark border border-success text-light'
//         }`}>
//           <h3 className="fw-bold mb-3">Ready to Stay Informed?</h3>
//           <p className="mb-4">
//             Join millions of readers who trust NewsPulse for their daily news
//           </p>
//           <div className="d-flex justify-content-center flex-wrap gap-3">
//             <a href="tel:+923161103616" className="btn btn-light btn-lg">
//               <FaPhone className="me-2" />
//               Call Support
//             </a>
//             <a href="mailto:ameetdhera@gmail.com" className="btn btn-outline-light btn-lg">
//               <FaEnvelope className="me-2" />
//               Email Support
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About;
import React from 'react';
import { FaBullseye, FaUsers, FaAward, FaGlobe, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

function About({ mode }) {
  const teamMembers = [
    {
      name: "Ameet Kumar Dhera",
      role: "Chief Editor & Founder (NewsPulse)",
      profession: "Full Stack Developer",
      image: "/ameet (1).png",
      bio: "Leading our editorial team with 8+ years of journalism experience",
      portfolio: "https://amishdhera.github.io/Ameet/",
      linkedin: "https://www.linkedin.com/in/ameet-kumar-dhera"
    },
    {
      name: "Ashir Khan",
      role: "Political Analyst",
      profession: "Full Stack Developer",
      image: "/ashir.webp",
      bio: "Expert in political commentary and international relations with 6+ years of experience",
      // portfolio: "https://amishdhera.github.io/Appportfolio/",
      linkedin: "https://www.linkedin.com/in/aashir-code-9619b123a/"
    },
    {
      name: "Wahab Khan",
      role: "Sports Correspondent",
      profession: "Full Stack Developer",
      image: "/wahab khan.jpg",
      bio: "Covering major sporting events with in-depth analysis and expert commentary",
      // portfolio: "https://amishdhera.github.io/Appportfolio/",
      linkedin: "https://www.linkedin.com/in/wahabniazi/"
    },
    {
      name: "Ali Muhammad",
      role: "Tech Journalist",
      profession: "Full Stack Developer",
      image: "/Ali.jpg",
      bio: "Breaking down complex tech trends for everyday readers with 5+ years of experience",
      // portfolio: "https://amishdhera.github.io/Appportfolio/",
      linkedin: "https://www.linkedin.com/in/ali-muhammadaslam/"
    }
  ];

  const stats = [
    { number: "50K+", label: "Daily Readers", icon: <FaUsers /> },
    { number: "100+", label: "Countries", icon: <FaGlobe /> },
    { number: "24/7", label: "News Coverage", icon: <FaAward /> },
    { number: "2018", label: "Founded", icon: <FaBullseye /> }
  ];

  return (
    <div className={`${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
      {/* Hero Section */}
      <div className="position-relative overflow-hidden">
        <div 
          className="position-relative"
          style={{ height: '60vh', minHeight: '500px' }}
        >
          <img
            src="/Poster.png"
            className="w-100 h-100"
            style={{ objectFit: 'cover', filter: 'brightness(0.6)' }}
            alt="News Banner"
          />
          <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
            <h1 className="display-3 fw-bold mb-3">About NewsPulse</h1>
            <p className="lead mb-4" style={{ maxWidth: '600px' }}>
              Trusted journalism that empowers, informs, and inspires millions worldwide
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <a href="#mission" className="btn btn-success btn-lg px-4">Our Mission</a>
              <a href="#team" className="btn btn-outline-light btn-lg px-4">Meet the Team</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Stats Section */}
        <div className="row g-4 mb-5">
          {stats.map((stat, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div className={`text-center p-4 rounded ${
                mode ? 'bg-white shadow-sm' : 'bg-dark border border-success'
              }`}>
                <div className="text-success mb-3" style={{ fontSize: '2rem' }}>
                  {stat.icon}
                </div>
                <h3 className="fw-bold text-success mb-2">{stat.number}</h3>
                <p className="mb-0 fw-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div id="mission" className="row align-items-center mb-5">
          <div className="col-lg-6">
            <h2 className="display-5 fw-bold mb-4">
              Our <span className="text-success">Mission</span>
            </h2>
            <p className="lead mb-4">
              We believe informed citizens build stronger societies. Our mission is to provide
              trusted, well-researched, and compelling journalism across every category.
            </p>
            <div className="row g-3">
              <div className="col-12">
                <h5 className="fw-bold text-success mb-3">
                  <FaBullseye className="me-2" />
                  What We Stand For
                </h5>
                <ul className="list-unstyled">
                  <li className="mb-2">✅ Truth and accuracy above all</li>
                  <li className="mb-2">✅ Unbiased and balanced reporting</li>
                  <li className="mb-2">✅ Innovation in digital storytelling</li>
                  <li>✅ Community engagement and impact</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className={`p-4 rounded ${
              mode ? 'bg-white shadow' : 'bg-dark border border-success'
            }`}>
              <h4 className="fw-bold text-success mb-3">Our Values</h4>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="text-center p-3">
                    <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🎯</div>
                    <h6 className="fw-bold">Accuracy</h6>
                    <small className="text-muted">Fact-checked content</small>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-center p-3">
                    <div className="text-success mb-2" style={{ fontSize: '2rem' }}>⚡</div>
                    <h6 className="fw-bold">Speed</h6>
                    <small className="text-muted">Real-time updates</small>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-center p-3">
                    <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🔍</div>
                    <h6 className="fw-bold">Depth</h6>
                    <small className="text-muted">In-depth analysis</small>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-center p-3">
                    <div className="text-success mb-2" style={{ fontSize: '2rem' }}>🌍</div>
                    <h6 className="fw-bold">Global</h6>
                    <small className="text-muted">Worldwide coverage</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="mb-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Meet Our Team</h2>
            <p className="lead">
              Dedicated professionals committed to delivering exceptional journalism
            </p>
          </div>
          <div className="row g-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className={`text-center p-4 rounded h-100 ${
                  mode ? 'bg-white shadow-sm' : 'bg-dark border border-success'
                }`}
                style={{ transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div className="position-relative d-inline-block mb-3">
                    <div className="border border-3 border-success rounded-circle p-2">
                      <img
                        src={member.image}
                        className="rounded-circle shadow"
                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                        alt={member.name}
                      />
                    </div>
                  </div>
                  <h5 className="fw-bold mb-2">
                    <a
                      href={member.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-success"
                    >
                      {member.name}
                    </a>
                  </h5>
                  <p className="text-success fw-semibold mb-1" style={{ fontSize: '0.85rem' }}>
                    {member.profession}
                  </p>
                  <p className="text-success fw-semibold mb-2" style={{ fontSize: '0.9rem' }}>
                    {member.role}
                  </p>
                  <p className="small text-muted mb-3">{member.bio}</p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success btn-sm"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section - Updated with WhatsApp */}
        <div className={`text-center p-5 rounded ${
          mode ? 'bg-success text-white' : 'bg-dark border border-success text-light'
        }`}>
          <h3 className="fw-bold mb-3">Ready to Stay Informed?</h3>
          <p className="mb-4">
            Join millions of readers who trust NewsPulse for their daily news
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/923161103616" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light btn-lg"
            >
              <FaWhatsapp className="me-2" />
              WhatsApp Support
            </a>
            {/* Email Button */}
            <a 
              href="mailto:amishdhera@gmail.com" 
              className="btn btn-outline-light btn-lg"
            >
              <FaEnvelope className="me-2" />
              Email Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import { Routes, Route } from "react-router-dom"
// import About from "./components/About";
// import New from "./components/New";
// import Newmain from "./components/Newmain";
// import Contact from "./components/Contact";
// import './App.css';
// function App() {

//   const [mode, setMode] = useState(true);

//   const handleToggle = () => {
//     setMode(!mode);
//   };


//   return (
//     <>
//       <div className={`min-vh-100 ${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
//         <Navbar mode={mode} toggleMode={handleToggle} title={'NewsPulse'} />

//         <Routes>
//           <Route path="/Home" element={<Newmain mode={mode} pagesize={6} category={"general"} />} />
//           <Route path="/About" element={<About mode={mode} />} />
//           <Route path="/Contact" element={<Contact mode={mode} />} />
//           <Route path="/Business" element={<Newmain mode={mode} pagesize={6} category={"business"} />} />
//           <Route path="/Technology" element={<Newmain mode={mode} pagesize={6} category={"technology"} />} />
//           <Route path="/Health" element={<Newmain mode={mode} pagesize={6} category={"health"} />} />
//           <Route path="/Sports" element={<Newmain mode={mode} pagesize={6} category={"Sports"} />} />
//           <Route path="/Science" element={<Newmain mode={mode} pagesize={6} category={"science"} />} />


//         </Routes>


//       </div>
//     </>
//   );
// }

// export default App;

import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/Contact";
import Newmain from "./components/Newmain";
import './App.css';

function App() {
const [mode, setMode] = useState(true); // true: light, false: dark

const handleToggle = () => {
setMode(!mode);
};

return (
<div className={`min-vh-100 ${mode ? 'bg-light text-dark' : 'bg-dark text-light'}`}> <Navbar mode={mode} toggleMode={handleToggle} title="NewsPulse" />

  <Routes>
    {/* Redirect root '/' to '/Home' */}
    <Route path="/" element={<Navigate to="/Home" />} />

    <Route path="/Home" element={<Newmain mode={mode} pagesize={6} category="general" />} />
    <Route path="/About" element={<About mode={mode} />} />
    <Route path="/Contact" element={<Contact mode={mode} />} />
    <Route path="/Business" element={<Newmain mode={mode} pagesize={6} category="business" />} />
    <Route path="/Technology" element={<Newmain mode={mode} pagesize={6} category="technology" />} />
    <Route path="/Health" element={<Newmain mode={mode} pagesize={6} category="health" />} />
    <Route path="/Sports" element={<Newmain mode={mode} pagesize={6} category="sports" />} />
    <Route path="/Science" element={<Newmain mode={mode} pagesize={6} category="science" />} />
  </Routes>
</div>

);
}

export default App;







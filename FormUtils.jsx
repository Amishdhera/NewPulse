// import { useState } from "react"

// function FormUntils({ mode }) {

//     const [text, setText] = useState('Enter text here')
//     const [isBold, setIsBold] = useState(false);


//     const handleChange = (event) => {

//         setText(event.target.value)
//     }
//     const handleClick = () => {
//         let updText = text.toUpperCase();
//         setText(updText);
//     }
//     const handleClick1 = () => {
//         let updText = text.toLowerCase();
//         setText(updText);


//     }
//     const handleBold = () => {
//         setIsBold(!isBold);
//     };



//     return (
//         <div className="container">
//             <br />
//             <h3 style={{ color: 'green', fontFamily: 'initial' }}>Form Component</h3>
//             <textarea className={`form-control ${mode ? 'bg-light border-dark' : 'bg-dark text-white border-success'}`}
//                 rows="10" value={text} onChange={handleChange}
//                 style={{ fontWeight: isBold ? "bold" : "normal", borderRadius: "8px", border: "2px solid black" }}></textarea>
//             <br />
//             <button style={{ borderRadius: "8px", border: "2px solid" }} className="btn btn-outline-success mt-2 me-2 " onClick={handleClick} >Uppercase</button>

//             <button style={{ borderRadius: "8px", border: "2px solid" }} className="btn btn-outline-danger mt-2 me-2" onClick={handleClick1} >Lowercase</button>

//             <button style={{ borderRadius: "8px", border: "2px solid" }} className="btn btn-outline-warning mt-2" onClick={handleBold}>
//                 {isBold ? "Unbold Text" : "Bold Text"}
//             </button>

//             <div className="mt-3">

//                 <h3 style={{ color: 'green', fontFamily: 'initial' }}>Text Summary</h3>
//                 <p><strong>Word:</strong> {text.split(" ").length}.<br /><strong>Text:</strong> {text.length}.</p>
//             </div>
//         </div>
//     )
// }
// export default FormUntils


//  {/* <li className="nav-item">
//                                 <Link className="nav-link active" aria-current="page" to="/">Home</Link>
//                             </li> */}
//                                   {/* <Route path="/" element={<FormUntils mode={mode} />} /> */}
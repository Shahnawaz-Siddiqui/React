
// import React, { useEffect, useState } from "react";

// const UseEffect = () => {
//     const [temp, setTemp] = useState("");
//     const [count, setCount] = useState(0);


//     useEffect(() => {
//         console.log("the component is up");

//         setTimeout(() => {
//             console.log("guess what");
//         }, 5000);

//     }, []);

//     useEffect(() => {
//         console.log("it looks like temp");
//     }, [temp]);

//     return (
//         <div>
//             <div>Use Effect Hook</div>
//             <br />

//             Temp: {temp}
//             <br />

//             <input
//                 id="tempID"
//                 onChange={(e) => setTemp(e.target.value)}
//             />

//             <br />

//             <button onClick={() => {
//                 setTemp(document.getElementById("tempID").value);
//                 setCount(count + 1);
//             }}>
//                 Update
//             </button>

//             <br />

//             Count: {count}
//             <br/>
//             <button onClick={()=>
//                 {
//                     setCount{count+1};
//                 }
//             }>Update</button>
//         </div>
//     );
// };

// export default UseEffect;

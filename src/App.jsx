// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import "./App.css";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <h1>React Core Concepts</h1>
      <Student></Student>
      <Person></Person>
      <Developer name="Abir" tech="JS"></Developer>
      <Developer name="Arif" tech="TS"></Developer>
      <Device brand="Apple" price="70000"></Device>
      <Device brand="Samsung" price="40000"></Device>
      <Device brand="Nokia" price="35000"></Device>
      <Player Name="Tamim" Runs="3000"></Player>
      <Player Name="Sakib" Runs="4000"></Player>
      {/* <Person></Person>
      <Sports></Sports>
      
      <Person></Person>
      <Sports></Sports>
      <Pet></Pet> */}
    </>
  );
}

function Person() {
  const age = 24;
  // <br></br>
  // <br></br>
  const name = 'Golam Rabbani Abir';

  const personStyle = {
    color: 'red',
    textAlign: 'center',
  }
  return(
  <p style={personStyle}>I am a person: {name} {age}</p>
  )
}

function Developer(props){
  console.log(props)
  return (
    <div style={{
      border: '2px solid green',
      borderRadius:'15px',
    }}>
    <h3>Developer: {props.name}</h3>
    <h2>Technology: {props.tech}</h2>
    </div>
  )
}


function Device(props){
  console.log(props)
  return (
    <div style={{
      border: '3px solid green',
      borderRadius: '20px',
    }}>

    <h3>IPHONE: {props.brand}</h3>
    <h3>SAMSUNG: {props.brand}</h3>
    <h3>NOKIA: {props.brand}</h3>
    </div>

  ) 
}

function Player({Name, Runs}){
  return (
    <div style={{
      border: '2px solid red',
      borderRadius:'30px'
    }}>
      <h3>Name:{Name}</h3>
      <h2>Runs:{Runs}</h2>
    </div>
  )
}

function Pet() {
  return (
    <div>
    <h1>Tiger</h1>
    <p>cat</p>
    <h3>lion</h3>
    </div>
  )
}

function Sports() {
  return (
    <div>
      <h3>Cricket</h3>
      <p>Its my favourite game</p>
      <ol>
        <li>Apple</li>
        <li>Mango</li>
        <li>Orange</li>
        <li>Banana</li>
      </ol>
    </div>
  )
}

function Student(){
  return (
    <div className="Student">
      Name:Abir
      <br></br>
      <br></br>
      Dprt:CSE
    </div>
  )
}

export default App;

// <>
//   <section id="center">
//     <div className="hero">
//       <img src={heroImg} className="base" width="170" height="179" alt="" />
//       <img src={reactLogo} className="framework" alt="React logo" />
//       <img src={viteLogo} className="vite" alt="Vite logo" />
//     </div>
//     <div>
//       <h1>Get started</h1>
//       <p>
//         Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//       </p>
//     </div>
//     <button
//       className="counter"
//       onClick={() => setCount((count) => count + 1)}
//     >
//       Count is {count}
//     </button>
//   </section>

//   <div className="ticks"></div>

//   <section id="next-steps">
//     <div id="docs">
//       <svg className="icon" role="presentation" aria-hidden="true">
//         <use href="/icons.svg#documentation-icon"></use>
//       </svg>
//       <h2>Documentation</h2>
//       <p>Your questions, answered</p>
//       <ul>
//         <li>
//           <a href="https://vite.dev/" target="_blank">
//             <img className="logo" src={viteLogo} alt="" />
//             Explore Vite
//           </a>
//         </li>
//         <li>
//           <a href="https://react.dev/" target="_blank">
//             <img className="button-icon" src={reactLogo} alt="" />
//             Learn more
//           </a>
//         </li>
//       </ul>
//     </div>
//     <div id="social">
//       <svg className="icon" role="presentation" aria-hidden="true">
//         <use href="/icons.svg#social-icon"></use>
//       </svg>
//       <h2>Connect with us</h2>
//       <p>Join the Vite community</p>
//       <ul>
//         <li>
//           <a href="https://github.com/vitejs/vite" target="_blank">
//             <svg
//               className="button-icon"
//               role="presentation"
//               aria-hidden="true"
//             >
//               <use href="/icons.svg#github-icon"></use>
//             </svg>
//             GitHub
//           </a>
//         </li>
//         <li>
//           <a href="https://chat.vite.dev/" target="_blank">
//             <svg
//               className="button-icon"
//               role="presentation"
//               aria-hidden="true"
//             >
//               <use href="/icons.svg#discord-icon"></use>
//             </svg>
//             Discord
//           </a>
//         </li>
//         <li>
//           <a href="https://x.com/vite_js" target="_blank">
//             <svg
//               className="button-icon"
//               role="presentation"
//               aria-hidden="true"
//             >
//               <use href="/icons.svg#x-icon"></use>
//             </svg>
//             X.com
//           </a>
//         </li>
//         <li>
//           <a href="https://bsky.app/profile/vite.dev" target="_blank">
//             <svg
//               className="button-icon"
//               role="presentation"
//               aria-hidden="true"
//             >
//               <use href="/icons.svg#bluesky-icon"></use>
//             </svg>
//             Bluesky
//           </a>
//         </li>
//       </ul>
//     </div>
//   </section>

//   <div className="ticks"></div>
//   <section id="spacer"></section>
// </>

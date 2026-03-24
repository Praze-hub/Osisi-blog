// // import React from 'react';
// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.tsx</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;


// // src/App.tsx
// import PostList from "./components/PostList";
// import CreatePost from "./components/CreatePost";

// export default function App() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>My Blog CMS</h1>
//       <CreatePost />
//       <PostList />
//     </div>
//   );
// }

// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import PostList from "./components/PostList";
// import CreatePost from "./components/CreatePost";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
//         <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
//         <Link to="/create">Create Post</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<PostList />} />
//         <Route path="/create" element={<CreatePost />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
// import PostList from "./components/PostList";
// import CreatePost from "./components/CreatePost";

// function Nav() {
//   const location = useLocation();

//   return (
//     <nav style={{
//       position: "fixed",
//       top: 0,
//       left: 0,
//       right: 0,
//       zIndex: 100,
//       background: "#0f0e0c",
//       borderBottom: "1px solid #2e2b25",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "0 2rem",
//       height: "56px",
//       fontFamily: "'DM Sans', sans-serif",
//     }}>
//       <span style={{
//         fontFamily: "'Playfair Display', serif",
//         fontSize: "1.1rem",
//         color: "#f0ebe0",
//         letterSpacing: "0.02em",
//       }}>
//         Osisi <span style={{ color: "#c9a84c" }}>Blog</span>
//       </span>

//       <div style={{ display: "flex", gap: "0.25rem" }}>
//         {[
//           { to: "/", label: "All Posts" },
//           { to: "/create", label: "New Post" },
//         ].map(({ to, label }) => {
//           const active = location.pathname === to;
//           return (
//             <Link
//               key={to}
//               to={to}
//               style={{
//                 padding: "0.45rem 1rem",
//                 fontSize: "0.75rem",
//                 letterSpacing: "0.12em",
//                 textTransform: "uppercase",
//                 textDecoration: "none",
//                 borderRadius: "2px",
//                 transition: "all 0.2s",
//                 background: active ? "#c9a84c" : "transparent",
//                 color: active ? "#0f0e0c" : "#7a7060",
//                 border: active ? "1px solid #c9a84c" : "1px solid transparent",
//               }}
//             >
//               {label}
//             </Link>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }

// export default function App() {
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body { background: #0f0e0c; }
//       `}</style>

//       <BrowserRouter>
//         <Nav />
//         <div style={{ paddingTop: "56px" }}>
//           <Routes>
//             <Route path="/" element={<PostList />} />
//             <Route path="/create" element={<CreatePost />} />
            
//           </Routes>
//         </div>
//       </BrowserRouter>
//     </>
//   );
// }
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";
import Blog from "./components/Blog";
import BlogPost from "./components/BlogPost";

function Nav() {
  const location = useLocation();

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      background: "#0f0e0c",
      borderBottom: "1px solid #2e2b25",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 2rem",
      height: "56px",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <Link to="/blog" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.1rem",
          color: "#f0ebe0",
          letterSpacing: "0.02em",
        }}>
          Osisi <span style={{ color: "#c9a84c" }}>Blog</span>
        </span>
      </Link>

      <div style={{ display: "flex", gap: "0.25rem", alignItems: "center" }}>
        {[{ to: "/blog", label: "Blog" }].map(({ to, label }) => {
          const active = location.pathname === to || location.pathname.startsWith("/blog/");
          return (
            <Link key={to} to={to} style={{
              padding: "0.45rem 1rem",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "2px",
              transition: "all 0.2s",
              background: active ? "#c9a84c" : "transparent",
              color: active ? "#0f0e0c" : "#7a7060",
              border: active ? "1px solid #c9a84c" : "1px solid transparent",
            }}>{label}</Link>
          );
        })}

        <span style={{ width: "1px", height: "16px", background: "#2e2b25", margin: "0 0.5rem" }} />

        {[
          { to: "/", label: "All Posts" },
          { to: "/create", label: "New Post" },
        ].map(({ to, label }) => {
          const active = location.pathname === to;
          return (
            <Link key={to} to={to} style={{
              padding: "0.45rem 1rem",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "2px",
              transition: "all 0.2s",
              background: active ? "#2e2b25" : "transparent",
              color: active ? "#f0ebe0" : "#4a4640",
              border: "1px solid transparent",
            }}>{label}</Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0f0e0c; }
      `}</style>

      <BrowserRouter>
        <Nav />
        <div style={{ paddingTop: "56px" }}>
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}
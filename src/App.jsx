// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "../src/component/pages/login";
// import Signup from "../src/component/pages/signup";
// import Dashboard from "../src/component/layout/dashboard";

// function App() {
//   return (
//     <BrowserRouter>

//       <Routes>

//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         <Route path="/dashboard/*" element={<Dashboard />} />

//       </Routes>

//     </BrowserRouter>
//   );
// }

import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoute";
import { SocketProvider } from "./context/SocketProvider";

function App() {
  return (
    <SocketProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SocketProvider>
  );
}

export default App;
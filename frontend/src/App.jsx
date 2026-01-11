import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Homepage from "./pages/Homepage.jsx";
import Samplepage from "./pages/Samplepage.jsx";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signuppage />} />
    </Routes>
  );
};

export default App;

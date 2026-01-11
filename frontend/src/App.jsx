import { Routes, Route } from "react-router-dom";
import Login from "./pages/Loginpage.jsx";
import Homepage from "./pages/Homepage.jsx";
import Signuppage from "./pages/Signup.jsx";


const App = () => {
  return (
   <Routes>
      <Route path="/" element={<Homepage/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signuppage />} />
      <Route path="/sample" element={<Samplepage />} />
    </Routes>
  );

};

export default App;

import { Routes, Route } from "react-router-dom";
import Login from "./pages/Loginpage.jsx";
import Homepage from "./pages/homepage.jsx";
import Signuppage from "./pages/Signup.jsx";
import TodoPage from "./todos/pages/TodoPage.jsx";
import CounterPage from "./todos/pages/CounterPage.jsx";
import Forgotpass from "./pages/Forgotpass.jsx";
import Header from "./components/Header.jsx";
import Allblogs from "./pages/Allblogs.jsx";
import Otp from "./pages/otp.jsx";
import Resetsuccess from "./pages/Resetsuccess.jsx";  
import NewPassword from "./pages/NewPassword.jsx";


const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signuppage />} />
        <Route path="/todos" element={<TodoPage />} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="/forgotpass" element={<Forgotpass />} />
        <Route path="/allblogs" element={<Allblogs/>}/>
        <Route path="/otp" element={<Otp />} />
        <Route path="/resetsuccess" element={<Resetsuccess />} />
        <Route path="/newpassword" element={<NewPassword />} />
      </Routes>
    </>
  );
};

export default App;

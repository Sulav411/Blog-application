import React from "react";
import login from "./pages/login";
const App = () => {
  return (
    <>
  
    <Routes>
      <Route path="/Login" components={<login />} />
    </Routes>
    </>
  )
};

export default App;

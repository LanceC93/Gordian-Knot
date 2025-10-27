import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Browse from "./pages/Browse";
import Visualize from  "./pages/Visualize";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/add" element={<Add/>}/>
      <Route path="/browse" element={<Browse/>}/>
      <Route path="/visualize" element={<Visualize/>}/>
    </Routes>
  );
}

export default App;

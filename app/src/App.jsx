import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Thread from "./pages/Thread";

function App() {
  return (
    <Router>  
      <Routes>  
        <Route path="/" element={<Home />} />
        <Route path="/thread" element={<Thread />} />
      </Routes>
    </Router>
  );
}

export default App;

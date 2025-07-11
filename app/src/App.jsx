import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Thread from "./pages/Thread";
import Profile from "./pages/Profile";

function App() {
  useEffect(() => {
    document.title = "Mineafo";
  
    const favicon = document.querySelector("link[rel~='icon']");
    
    if (favicon) {
      favicon.href = "https://minecraft.wiki/images/Grass_Block_%28side_texture%29_JE2_BE2.png?e6e91";
    } else {
      const newFavicon = document.createElement("link");
      newFavicon.rel = "icon";
      newFavicon.href = "https://minecraft.wiki/images/Grass_Block_%28side_texture%29_JE2_BE2.png?e6e91";
      document.head.appendChild(newFavicon);
    }
  }, []);

  return (
    <Router>  
      <Routes>  
        <Route path="/" element={<Home />} />
        <Route path="/thread/:id" element={<Thread />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;

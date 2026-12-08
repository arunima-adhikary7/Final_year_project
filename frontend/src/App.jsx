
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Review from "./pages/Review";
import Camera from "./components/CameraAccess";
import Recommendations from "./pages/Recommendations";
import AppLayout from "./components/AppLayout";
import Conversation from "./pages/Conversation";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/review" element={<Review />} />
          <Route path="/camera" element={<Camera />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/conversation" element={<Conversation />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Review from "./pages/Review";
import Camera from "./components/CameraAccess";
import Recommendations from "./pages/Recommendations";
import AppLayout from "./components/AppLayout";
import Conversation from "./pages/Conversation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Welcome to MoodMate</h1>} />
        <Route path="/review" element={<Review />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/recommendations" element={<Recommendations />} />

        <Route element={<AppLayout />}>
          <Route path="/conversation" element={<Conversation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
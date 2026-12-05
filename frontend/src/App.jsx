
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Review from "./pages/Review";
import Camera from "./components/CameraAccess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Welcome to MoodMate</h1>} />
        <Route path="/review" element={<Review />} />
        <Route path='/camera' element={<Camera />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast";
import Home from "./components/Home";
import Main_layout from "./components/Main_layout";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {


  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<ProtectedRoute> <Main_layout /></ProtectedRoute>}>
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Route>
        {/* Auth routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

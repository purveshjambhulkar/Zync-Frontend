import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./App.css";
import "./Index.css";
import Authentication from "./pages/Authentication/Authentication";
import TestingLogin from "./pages/other/TestingLogin";
import HomePage from "./pages/HomePage/HomePage";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <Routes>
      <Route path="/login" element={<Authentication />} />
      {/* <Route path="/testlogin" element={<TestingLogin />} /> */}
      <Route path="/*" element={token ? <HomePage /> : <Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;

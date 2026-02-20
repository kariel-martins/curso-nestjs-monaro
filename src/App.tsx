import { Navigate, Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import ProjectPage from "@/pages/project";
import SigninPage from "@/pages/signin";
import SignupPage from "@/pages/signup";

function App() {
  function RootRoute() {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      return <Navigate to="/signin" replace />;
    }
    return <IndexPage />;
  }

  return (
    <Routes>
      <Route element={<RootRoute />} path="/" />
      <Route element={<ProjectPage />} path=":projectId" />
      <Route element={<SigninPage />} path="/signin" />
      <Route element={<SignupPage />} path="/signup" />
    </Routes>
  );
}

export default App;

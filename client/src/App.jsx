import { AuthProvider } from "./components/AuthProvider";
import { RegisterForm } from "./components/RegisterForm";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Feed } from "./components/Feed";
import { LoginForm } from "./components/LoginForm";
import { NavBar } from "./components/NavBar";
import { PostEditor } from "./components/PostEditor";

export default function App() {
  return (
    <AuthProvider><BrowserRouter>
      <NavBar />
      <main className="w-full px-4 py-6 md:mx-auto md:max-w-2xl md:px-6 md:py-8">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/write" element={<PostEditor />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />
        </Routes>
      </main>
    </BrowserRouter></AuthProvider>
  );
}

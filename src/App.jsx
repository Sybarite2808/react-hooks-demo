import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Posts from "./pages/Posts";
import Users from "./pages/Users";
import Auth from "./pages/Auth";
import ThemeToggle from "./components/ThemeToggle";
import WindowSizeInfo from "./components/WindowSizeInfo";

function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 bg-gray-100">
        <Link to="/">Posts</Link>
        <Link to="/users">Users</Link>
        <Link to="/auth">Login/Signup</Link>
      </nav>
      <ThemeToggle />
      <WindowSizeInfo />
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import RegisterPage from './pages/register/RegisterPage';
import LoginPage from './pages/login/LoginPage';
import HomePage from './pages/home/HomePage.jsx';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import Layout from './components/layout/Layout.jsx';
import ProfilePage from './pages/profile/ProfilePage';
import SettingPage from './pages/setting/SettingPage.jsx';
import PostPage from './pages/post/PostPage.jsx';
import DashBoard from './pages/dashBoard/DashBoard.jsx';

function App() {
  return (
      <Routes>
        {/* Public routes */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        
        {/* Routes with layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/profile" element={<ProfilePage />} /> */}
          <Route path="/setting" element={<SettingPage />} />
        </Route>

        {/* 404 page */}
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/dashboard" element={<DashBoard />} />
      <Route path="/upload" element={<PostPage />} />
    
      </Routes>
  );
}

export default App;

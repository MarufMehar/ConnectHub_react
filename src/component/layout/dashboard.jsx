import { NavLink, Routes, Route, useNavigate } from "react-router-dom";  // add useNavigate
import Chats  from "../pages/Chats";
import VideoCalls from "../pages/VideoCalss";
import Groups   from "../pages/Groups";
import Friends   from "../pages/Friends";
import "./dashboard.css";
import { connectSocket, disconnectSocket, offMessage, onMessage, sendMessage } from "../../socket/socketService";
import { useEffect } from "react";

const NAV = [
  { to: ".",         icon: "", label: "Chat", end: true },
  { to: "VideoCalls", icon: "", label: "Video Call" },
  { to: "Groups",   icon: "", label: "Groups" },
  { to: "Friends",   icon: "", label: "Friends" },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();        
    navigate("/");              
  };
  useEffect(() => {
  // connect socket
  connectSocket();

  // listen message
  onMessage((data) => {
    console.log("📩 Received:", data);
  });

  return () => {
    offMessage();
    disconnectSocket();
  };
}, []);

  return (
    <div className="bf-layout">

      <aside className="bf-sidebar">
        <div className="bf-sidebar-brand">
          <div className="bf-sidebar-icon">⚡</div>
          <div>
            <span className="bf-brand-name">Connect Hub</span>
            <span className="bf-brand-sub">Chat And Video Calls</span>
          </div>
        </div>

        <nav className="bf-nav">
          <span className="bf-nav-label">Menu</span>
          {NAV.map(({ to, icon, label, end }) => (
            <NavLink
              key={to} to={to} end={end}
              className={({ isActive }) => "bf-nav-link" + (isActive ? " active" : "")}
            >
              <span className="bf-nav-icon">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* ── Sidebar footer with logout ── */}
        <div className="bf-sidebar-footer">
          <button onClick={() => sendMessage("Hello from Dashboard")}>
  Test Socket
</button>
          <div className="bf-user-avatar">A</div>
          <div style={{ flex: 1 }}>
            <span className="bf-user-name">Admin</span>
            <span className="bf-user-role">Owner</span>
          </div>
          <button className="bf-logout-btn" onClick={handleLogout} title="Logout">
            ↩
          </button>
        </div>

      </aside>

      <main className="bf-main">
        <Routes>
          <Route path="/"         element={<Chats />}  />
          <Route path="VideoCalls" element={<VideoCalls />} />
          <Route path="Groups"   element={<Groups />}   />
          <Route path="Friends"   element={<Friends />}   />
        </Routes>
      </main>

    </div>
  );
}
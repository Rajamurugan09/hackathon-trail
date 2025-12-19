import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { chatService } from "../../services/chat.service";
import "../../styles/globals.css";
import logo from "../../assets/logo.svg";

const Sidebar = () => {
  const { logout, user, setCurrentSessionId, currentSessionId } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchSessions = async () => {
      if (user?.name) {
        try {
          const res = await chatService.getSessions(user.name);
          if (res.sessions) {
            setSessions(res.sessions);
          }
        } catch (err) {
          console.error("Failed to load sessions", err);
        }
      }
    };
    fetchSessions();
  }, [user, currentSessionId]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleNewChat = () => {
    setCurrentSessionId(null);
    navigate("/");
  };

  const handleSessionClick = (sessionId) => {
    setCurrentSessionId(sessionId);
    navigate("/");
  };

  const navItems = [
    { path: "/", label: "Home", icon: "bi-house" },
    { path: "/sources", label: "Sources", icon: "bi-folder" },
    { path: "/email-history", label: "Email History", icon: "bi-envelope" },
  ];

  const showRecent =
    location.pathname === "/" || location.pathname === "/chatbot";

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div
        className="brand"
        style={{
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
          paddingLeft: isCollapsed ? 0 : "12px",
        }}
      >
        {!isCollapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div>
              <img
                src={logo}
                alt="AssistHub Logo"
                style={{
                  width: "2rem",
                  height: "2rem",
                }}
              />
            </div>
            <span className="brand-text">AssistHub</span>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            padding: "4px",
          }}
        >
          ☰
        </button>
      </div>

      {/* New Chat Button */}
      {!isCollapsed && (
        <button
          onClick={handleNewChat}
          className="btn btn-primary"
          style={{
            width: "100%",
            marginBottom: "24px",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <span>+</span> New Chat
        </button>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            title={isCollapsed ? item.label : ""}
          >
            <span className="nav-icon">
              <i className={`bi ${item.icon}`}></i>
            </span>
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}

        {showRecent && !isCollapsed && (
          <div
            className="recent-section"
            style={{ marginTop: "32px", paddingLeft: "8px" }}
          >
            <h3
              style={{
                fontSize: "0.75rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}
            >
              Recent Chats
            </h3>

            <div style={{ maxHeight: "200px", overflowY: "auto" }}>
              {sessions.map((session) => (
                <div
                  key={session.session_id}
                  className="session-item"
                  style={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "4px",
                    padding: "6px 8px",
                    cursor: "pointer",
                    borderRadius: "4px",
                    fontSize: "0.85rem",
                    color: "#6b807bff",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#d6e7e3ff";
                    const btn = e.currentTarget.querySelector(".more-btn");
                    if (btn) btn.style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    const btn = e.currentTarget.querySelector(".more-btn");
                    if (btn) btn.style.opacity = "0";
                  }}
                >
                  <div
                    onClick={() => handleSessionClick(session.session_id)}
                    style={{
                      flex: 1,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      paddingRight: "8px",
                    }}
                  >
                    {session.title || "Untitled Session"}
                  </div>

                  <div style={{ position: "relative" }}>
                    <button
                      className="more-btn"
                      style={{
                        opacity: 0,
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "#6b7280",
                        fontWeight: "bold",
                        padding: "0 4px",
                        transition: "opacity 0.2s",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        const menu = document.getElementById(
                          `menu-${session.session_id}`
                        );
                        if (menu)
                          menu.style.display =
                            menu.style.display === "block" ? "none" : "block";
                      }}
                    >
                      ⋮
                    </button>

                    <div
                      id={`menu-${session.session_id}`}
                      style={{
                        display: "none",
                        position: "absolute",
                        right: 0,
                        top: "100%",
                        background: "white",
                        border: "1px solid #e5e7eb",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        borderRadius: "4px",
                        zIndex: 20,
                        minWidth: "80px",
                        padding: "4px 0",
                      }}
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.display = "none")
                      }
                    >
                      <button
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (
                            window.confirm(
                              "Are you sure you want to delete this chat?"
                            )
                          ) {
                            try {
                              await chatService.deleteSession(
                                session.session_id,
                                user.name
                              );
                              setSessions((prev) =>
                                prev.filter(
                                  (s) => s.session_id !== session.session_id
                                )
                              );
                              if (currentSessionId === session.session_id) {
                                handleNewChat();
                              }
                            } catch (err) {
                              console.error("Failed to delete session", err);
                            }
                          }
                          document.getElementById(
                            `menu-${session.session_id}`
                          ).style.display = "none";
                        }}
                        style={{
                          display: "block",
                          width: "100%",
                          textAlign: "left",
                          padding: "4px 12px",
                          background: "transparent",
                          border: "none",
                          color: "#ef4444",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          (e.target.style.background = "#fef2f2")
                        }
                        onMouseLeave={(e) =>
                          (e.target.style.background = "transparent")
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {sessions.length === 0 && (
                <div style={{ fontSize: "0.8rem", color: "#d1d5db" }}>
                  No recent chats
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <div
        style={{
          marginTop: "auto",
          paddingTop: "16px",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        <button
          className="btn btn-ghost"
          style={{
            width: "100%",
            justifyContent: isCollapsed ? "center" : "flex-start",
            color: "#ef4444",
            paddingLeft: isCollapsed ? 0 : "8px",
          }}
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-right"></i>
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

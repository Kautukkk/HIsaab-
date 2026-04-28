"use client";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { User, LogOut } from "lucide-react";

export default function CustomUserButton() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  if (!user) return null;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          background: "rgba(255,255,255,0.1)", 
          border: "none", 
          borderRadius: "50%", 
          width: 36, 
          height: 36, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center",
          cursor: "pointer",
          color: "#fff"
        }}
      >
        {user.firstName ? user.firstName[0].toUpperCase() : <User size={18} />}
      </button>

      {isOpen && (
        <div style={{
          position: "absolute",
          top: "100%",
          right: 0,
          marginTop: 8,
          width: 200,
          background: "#1a1a22",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 8,
          padding: "8px 0",
          zIndex: 50,
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
        }}>
          <div style={{ padding: "8px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", marginBottom: 8 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: "bold", color: "#fff" }}>
              {user.firstName} {user.lastName}
            </p>
            <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
              {user.email}
            </p>
          </div>
          <button 
            onClick={logout}
            style={{ 
              width: "100%", 
              background: "transparent", 
              border: "none", 
              color: "#ff4d4d", 
              padding: "8px 16px", 
              textAlign: "left",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

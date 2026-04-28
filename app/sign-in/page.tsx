"use client";
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.user);
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    marginBottom: 16,
    outline: "none",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "#0b0b10" }}>
      <div style={{ width: 420, background: "#0f0f16", padding: 32, borderRadius: 16, boxShadow: "0 8px 30px rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <h2 style={{ color: "#fff", marginBottom: 24, fontSize: 24, fontWeight: "bold", textAlign: "center" }}>Welcome Back</h2>
        {error && <div style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", color: "rgba(255,255,255,0.7)", marginBottom: 8, fontSize: 14 }}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={inputStyle} placeholder="you@example.com" />
          
          <label style={{ display: "block", color: "rgba(255,255,255,0.7)", marginBottom: 8, fontSize: 14 }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={inputStyle} placeholder="••••••••" />
          
          <button type="submit" disabled={loading} style={{ width: "100%", padding: 14, borderRadius: 8, background: "#3b72f0", color: "#fff", border: "none", fontWeight: "bold", cursor: loading ? "not-allowed" : "pointer", marginTop: 8 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p style={{ color: "rgba(255,255,255,0.5)", textAlign: "center", marginTop: 24, fontSize: 14 }}>
          Don't have an account? <a href="/sign-up" style={{ color: "#3b72f0", textDecoration: "none" }}>Sign up</a>
        </p>
      </div>
    </div>
  );
}

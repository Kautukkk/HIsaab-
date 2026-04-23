"use client";
import React from "react";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "#0b0b10" }}>
      <div style={{ width: 480, background: "#0f0f16", padding: 24, borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>
        <SignUp path="/sign-up" routing="path" />
      </div>
    </div>
  );
}

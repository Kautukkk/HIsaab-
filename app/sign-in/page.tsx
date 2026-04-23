"use client";
import React from "react";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "#0b0b10" }}>
      <div style={{ width: 420, background: "#0f0f16", padding: 24, borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>
        <SignIn path="/sign-in" routing="path" />
      </div>
    </div>
  );
}

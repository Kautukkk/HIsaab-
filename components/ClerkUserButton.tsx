"use client";
import React from "react";
import { UserButton } from "@clerk/nextjs";

export default function ClerkUserButton() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center" }}>
      <UserButton />
    </div>
  );
}

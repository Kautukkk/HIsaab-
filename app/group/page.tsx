"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function GroupPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        // Redirect to a default group or handle group listing
        router.replace(`/group/default`);
      } else {
        router.replace("/");
      }
    }
  }, [isLoading, user, router]);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1a22", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      Loading dashboard...
    </div>
  );
}
"use client";

import { useOrganization } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function GroupPage() {
  const { organization, isLoaded } = useOrganization();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded) {
      if (organization) {
        router.replace(`/group/${organization.id}`);
      } else {
        router.replace("/");
      }
    }
  }, [isLoaded, organization, router]);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1a22", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      Loading dashboard...
    </div>
  );
}
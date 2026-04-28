"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import CustomUserButton from "@/components/CustomUserButton";

export function OrganizationSwitcher(_props?: any) {
  return <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Groups (Custom)</div>;
}

export function OrganizationProfile(_props?: any) {
  return <div style={{ color: "white" }}>Organization Profile (Custom Implementation Needed)</div>;
}

export function CreateOrganization(_props?: any) {
  const { user } = useAuth();
  const [name, setName] = React.useState("");

  if (!user) {
    return <div style={{ color: "rgba(255,255,255,0.6)", padding: 20 }}>Please sign in to create a group.</div>;
  }

  return (
    <div style={{ color: "white" }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Create a New Group</h3>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 24 }}>Give your group a name to start tracking expenses.</p>
      
      <div style={{ marginBottom: 20 }}>
        <label style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 8, fontWeight: 600 }}>Group Name</label>
        <input 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Paris Trip, Apartment 4B"
          style={{ width: "100%", padding: "12px 16px", borderRadius: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", outline: "none", fontFamily: "'Outfit', sans-serif" }}
        />
      </div>

      <button 
        style={{ padding: "12px 24px", borderRadius: 10, background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", color: "#fff", border: "none", cursor: "pointer", fontWeight: 700, fontFamily: "'Outfit', sans-serif", width: "100%" }}
        onClick={() => {
          if (!name) return;
          alert(`Group "${name}" created! (Mock)`);
          setName("");
        }}
      >
        Create Group
      </button>
    </div>
  );
}

export function OrganizationList(_props?: any) {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px" }}>
        <h3 style={{ fontSize: 18, color: "#fff", marginBottom: 12 }}>Sign in to view your groups</h3>
        <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 24, fontSize: 14 }}>Manage shared expenses with your friends and family.</p>
        <button 
          onClick={() => router.push('/sign-in')}
          style={{ padding: "10px 24px", borderRadius: 8, background: "#4f46e5", color: "#fff", border: "none", cursor: "pointer", fontWeight: 600, fontFamily: "'Outfit', sans-serif" }}
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div style={{ color: "white" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Your Groups</h3>
        <button 
          style={{ padding: "8px 16px", borderRadius: 6, background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer", fontSize: 13, fontFamily: "'Outfit', sans-serif" }}
        >
          + Create Group
        </button>
      </div>
      
      <div style={{ display: "grid", gap: 12 }}>
         <div style={{ padding: 16, background: "rgba(255,255,255,0.05)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", transition: "all 0.2s" }} onClick={() => router.push('/group/g1')}>
            <div style={{ fontWeight: 600, fontSize: 16 }}>Coby's Concert</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>4 members</div>
         </div>
      </div>
    </div>
  );
}

export function useOrganization(_props?: any) {
  return {
    organization: { id: "default", name: "Default Group", membersCount: 3 },
    memberships: { 
      data: [
        {
          id: "mem1",
          role: "org:admin",
          createdAt: new Date().toISOString(),
          publicUserData: { userId: "user_1", identifier: "admin@hisaab.com", firstName: "Kautuk", lastName: "Nagore", imageUrl: "" }
        },
        {
          id: "mem2",
          role: "org:member",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          publicUserData: { userId: "user_2", identifier: "coby@example.com", firstName: "Coby", lastName: "Cotton", imageUrl: "" }
        },
        {
          id: "mem3",
          role: "org:member",
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          publicUserData: { userId: "user_3", identifier: "alex@example.com", firstName: "Alex", lastName: "Chen", imageUrl: "" }
        }
      ] as any[] 
    },
    isLoaded: true
  };
}

export function useOrganizationList(_props?: any) {
  const { user } = useAuth();
  
  return {
    userMemberships: { 
      data: user ? [
        { id: "m1", role: "org:admin", organization: { id: "g1", name: "Coby's Concert" } },
        { id: "m2", role: "org:member", organization: { id: "g2", name: "Paris Trip 2025" } }
      ] : [] 
    },
    isLoaded: true,
    setActive: (_props?: any) => {}
  };
}

export function useUser() {
  const { user, isLoading } = useAuth();
  return {
    user,
    isLoaded: !isLoading,
    isSignedIn: !!user
  };
}

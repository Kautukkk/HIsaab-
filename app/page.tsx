"use client";

import { Users, PlusCircle, ReceiptText, ArrowRight, Zap, ShieldCheck, BadgeDollarSign, Mail, UserPlus, Settings, List, Crown, User, X, Check, Mountain, Palmtree, Utensils, Home, ShoppingBag, Film, Coffee, Car, Plane, Wallet, Bus } from "lucide-react";
import CustomUserButton from "@/components/CustomUserButton";
import { OrganizationSwitcher, OrganizationProfile, CreateOrganization, OrganizationList, useOrganization, useOrganizationList, useUser } from "@/lib/customAuthUI";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const features = [
  {
    Icon: Users,
    title: "Group expense tracking",
    description:
      "Easily add group members to your expense. All the expenses are added up and divided by the number of people in the group.",
    iconColor: "#f97316",
    iconBg: "rgba(249,115,22,0.15)",
    cardAccent: "rgba(249,115,22,0.12)",
    border: "rgba(249,115,22,0.2)",
    bgGrad: "linear-gradient(145deg, rgba(249,115,22,0.18) 0%, rgba(30,22,14,0.95) 65%)",
    pattern: "cars",
  },
  {
    Icon: PlusCircle,
    title: "Individual expense addition",
    description:
      "Add expenses to your group. You can add your expenses, and they will be automatically added to your group's expenses.",
    iconColor: "#4ECDC4",
    iconBg: "rgba(78,205,196,0.15)",
    cardAccent: "rgba(78,205,196,0.1)",
    border: "rgba(78,205,196,0.2)",
    bgGrad: "linear-gradient(145deg, rgba(78,205,196,0.18) 0%, rgba(14,22,22,0.95) 65%)",
    pattern: "dining",
  },
  {
    Icon: ReceiptText,
    title: "Expense viewing",
    description:
      "View all your expenses in one place. You can see how much you've spent and how much you owe.",
    iconColor: "#A78BFA",
    iconBg: "rgba(167,139,250,0.15)",
    cardAccent: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.2)",
    bgGrad: "linear-gradient(145deg, rgba(167,139,250,0.18) 0%, rgba(18,14,28,0.95) 65%)",
    pattern: "faces",
  },
];

// SVG illustration patterns for each card
function CarsSVG({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", opacity: 0.55 }}>
      {/* Ground */}
      <rect x="55" y="88" width="130" height="34" rx="6" fill={color} fillOpacity="0.6" />
      {/* Car roof */}
      <rect x="82" y="68" width="86" height="26" rx="8" fill={color} fillOpacity="0.45" />
      {/* Windows */}
      <rect x="90" y="73" width="30" height="16" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="128" y="73" width="30" height="16" rx="3" fill="rgba(255,255,255,0.15)" />
      {/* Wheels */}
      <circle cx="90" cy="122" r="18" fill={color} opacity="0.5" />
      <circle cx="90" cy="122" r="8" fill={color} opacity="0.3" />
      <circle cx="170" cy="122" r="18" fill={color} opacity="0.5" />
      <circle cx="170" cy="122" r="8" fill={color} opacity="0.3" />
      {/* People silhouettes */}
      <circle cx="30" cy="75" r="10" fill={color} opacity="0.5" />
      <rect x="22" y="86" width="16" height="30" rx="5" fill={color} opacity="0.4" />
      <circle cx="55" cy="72" r="9" fill={color} opacity="0.45" />
      <rect x="47" y="82" width="14" height="28" rx="4" fill={color} opacity="0.35" />
      <circle cx="215" cy="78" r="10" fill={color} opacity="0.5" />
      <rect x="207" y="89" width="16" height="29" rx="5" fill={color} opacity="0.4" />
      <circle cx="238" cy="74" r="9" fill={color} opacity="0.45" />
      <rect x="230" y="84" width="14" height="28" rx="4" fill={color} opacity="0.35" />
    </svg>
  );
}

function DiningSVG({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", opacity: 0.55 }}>
      {/* Table */}
      <ellipse cx="130" cy="95" rx="70" ry="28" fill={color} opacity="0.35" />
      <rect x="60" y="88" width="140" height="16" rx="4" fill={color} opacity="0.45" />
      {/* Items on table */}
      <circle cx="105" cy="82" r="8" fill={color} opacity="0.4" />
      <circle cx="130" cy="80" r="6" fill={color} opacity="0.35" />
      <circle cx="155" cy="82" r="8" fill={color} opacity="0.4" />
      {/* People around table */}
      {/* Top */}
      <circle cx="100" cy="42" r="12" fill={color} opacity="0.6" />
      <path d="M84 70 Q100 58 116 70" stroke={color} strokeWidth="12" strokeLinecap="round" opacity="0.45" />
      <circle cx="160" cy="42" r="12" fill={color} opacity="0.6" />
      <path d="M144 70 Q160 58 176 70" stroke={color} strokeWidth="12" strokeLinecap="round" opacity="0.45" />
      {/* Bottom */}
      <circle cx="100" cy="148" r="12" fill={color} opacity="0.55" />
      <path d="M84 122 Q100 134 116 122" stroke={color} strokeWidth="12" strokeLinecap="round" opacity="0.4" />
      <circle cx="160" cy="148" r="12" fill={color} opacity="0.55" />
      <path d="M144 122 Q160 134 176 122" stroke={color} strokeWidth="12" strokeLinecap="round" opacity="0.4" />
      {/* Side people */}
      <circle cx="30" cy="88" r="12" fill={color} opacity="0.55" />
      <path d="M42 80 Q52 88 42 96" stroke={color} strokeWidth="10" strokeLinecap="round" opacity="0.4" />
      <circle cx="230" cy="88" r="12" fill={color} opacity="0.55" />
      <path d="M218 80 Q208 88 218 96" stroke={color} strokeWidth="10" strokeLinecap="round" opacity="0.4" />
      {/* Plant */}
      <rect x="210" y="28" width="6" height="24" rx="3" fill={color} opacity="0.5" />
      <ellipse cx="213" cy="26" rx="16" ry="12" fill={color} opacity="0.4" />
    </svg>
  );
}


function FacesSVG({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", opacity: 0.55 }}>
      {/* Background person - largest */}
      <ellipse cx="155" cy="58" rx="38" ry="46" fill={color} opacity="0.35" />
      <ellipse cx="155" cy="50" rx="28" ry="32" fill={color} opacity="0.4" />
      {/* Hair */}
      <ellipse cx="155" cy="24" rx="28" ry="14" fill={color} opacity="0.5" />
      {/* Neck */}
      <rect x="144" y="80" width="22" height="20" rx="4" fill={color} opacity="0.35" />
      {/* Shoulders */}
      <path d="M100 160 Q155 120 210 160" fill={color} opacity="0.3" />

      {/* Middle person */}
      <ellipse cx="100" cy="70" rx="34" ry="42" fill={color} opacity="0.45" />
      <ellipse cx="100" cy="62" rx="25" ry="29" fill={color} opacity="0.5" />
      {/* Glasses */}
      <rect x="84" y="57" width="14" height="9" rx="4" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      <rect x="102" y="57" width="14" height="9" rx="4" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      <line x1="98" y1="61" x2="102" y2="61" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      {/* Hair */}
      <ellipse cx="100" cy="36" rx="25" ry="12" fill={color} opacity="0.55" />
      <rect x="92" y="90" width="16" height="18" rx="3" fill={color} opacity="0.4" />
      <path d="M50 160 Q100 125 150 160" fill={color} opacity="0.35" />

      {/* Front person */}
      <ellipse cx="55" cy="80" rx="30" ry="38" fill={color} opacity="0.55" />
      <ellipse cx="55" cy="72" rx="22" ry="26" fill={color} opacity="0.6" />
      {/* Hair long */}
      <ellipse cx="55" cy="48" rx="22" ry="11" fill={color} opacity="0.65" />
      <rect x="33" y="50" width="8" height="48" rx="4" fill={color} opacity="0.45" />
      <rect x="74" y="50" width="8" height="48" rx="4" fill={color} opacity="0.45" />
      <rect x="45" y="98" width="20" height="16" rx="3" fill={color} opacity="0.5" />
      <path d="M10 160 Q55 128 100 160" fill={color} opacity="0.4" />
    </svg>
  );
}

function HeroBackground() {
  return (
    <svg viewBox="0 0 900 420" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}>
      {/* Base warm parchment bg */}
      <rect width="900" height="420" fill="#c8a870" />
      <rect width="900" height="420" fill="url(#bgGrad)" />

      {/* Clipboard */}
      <rect x="490" y="20" width="180" height="280" rx="8" fill="#2d6b3a" />
      <rect x="490" y="40" width="180" height="260" rx="4" fill="#f5f0e8" />
      <circle cx="580" cy="22" r="16" fill="#1e4f2a" />
      <circle cx="580" cy="22" r="10" fill="#2d6b3a" />
      <rect x="565" y="18" width="30" height="8" rx="4" fill="#1e4f2a" />

      {/* Receipt lines on clipboard */}
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x="510" y={70 + i * 18} width={100 + (i % 3) * 20} height="5" rx="2" fill="#ccc" opacity="0.6" />
      ))}
      <rect x="510" y="250" width="60" height="6" rx="2" fill="#999" opacity="0.5" />
      <rect x="590" y="250" width="60" height="6" rx="2" fill="#999" opacity="0.5" />

      {/* Second paper/receipt */}
      <rect x="620" y="60" width="140" height="200" rx="6" fill="#ede8dc" transform="rotate(3 620 60)" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x="635" y={80 + i * 20} width={80 + (i % 2) * 30} height="5" rx="2" fill="#bbb" opacity="0.5" transform="rotate(3 635 80)" />
      ))}

      {/* Green envelope */}
      <rect x="80" y="30" width="90" height="70" rx="8" fill="#a8c4a0" transform="rotate(-12 80 30)" />
      <path d="M80 30 L125 65 L170 30" stroke="#88a878" strokeWidth="3" fill="none" transform="rotate(-12 80 30)" />
      {/* Beige small envelope */}
      <rect x="60" y="90" width="70" height="55" rx="6" fill="#c8b088" transform="rotate(8 60 90)" />

      {/* Coffee cup top right */}
      <ellipse cx="820" cy="55" rx="36" ry="12" fill="#6b4226" opacity="0.7" />
      <rect x="784" y="48" width="72" height="60" rx="8" fill="#7d4e2a" opacity="0.65" />
      <path d="M856 62 Q876 62 876 78 Q876 94 856 94" stroke="#6b4226" strokeWidth="5" fill="none" opacity="0.6" />

      {/* Blue ruler */}
      <rect x="760" y="80" width="12" height="220" rx="4" fill="#a8c4d4" transform="rotate(8 760 80)" opacity="0.8" />

      {/* Pencil */}
      <rect x="700" y="160" width="8" height="160" rx="3" fill="#f0c040" transform="rotate(-5 700 160)" />
      <rect x="700" y="300" width="8" height="20" rx="2" fill="#e0a030" transform="rotate(-5 700 160)" />

      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="900" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3a2a18" stopOpacity="0.3" />
          <stop offset="40%" stopColor="#c8a870" stopOpacity="0" />
          <stop offset="100%" stopColor="#a07840" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Invite Members Custom Component ───
function InviteMembersForm() {
  const { organization } = useOrganization();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("org:member");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleInvite = async () => {
    if (!email || !organization) return;
    setStatus("sending");
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const subject = encodeURIComponent(`Invitation to join ${organization.name} on Hisaab`);
      const body = encodeURIComponent(`Hi there,\n\nYou have been invited to join the group "${organization.name}" on Hisaab.\n\nClick the link below to accept the invitation and start tracking expenses together:\nhttp://localhost:3000/group\n\nCheers,\nThe Hisaab Team`);
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`, '_blank');
      setStatus("success");
      setMessage(`Invitation sent to ${email}!`);
      setEmail("");
      setTimeout(() => { setStatus("idle"); setMessage(""); }, 3500);
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.errors?.[0]?.longMessage || err?.message || "Failed to send invitation");
      setTimeout(() => { setStatus("idle"); setMessage(""); }, 4000);
    }
  };

  if (!organization) return null;

  const inputStyle: React.CSSProperties = {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "#fff",
    fontSize: 14,
    fontFamily: "'Outfit', sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    flex: 1,
    minWidth: 200,
  };

  return (
    <div style={{
      background: "linear-gradient(145deg, rgba(59,114,240,0.08) 0%, rgba(20,20,30,0.95) 100%)",
      borderRadius: 16,
      border: "1px solid rgba(59,114,240,0.18)",
      padding: "24px 28px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: "rgba(59,114,240,0.15)",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "1px solid rgba(59,114,240,0.25)",
        }}>
          <UserPlus size={20} color="#3b72f0" />
        </div>
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 700, color: "#fff", margin: 0 }}>Invite Members</h4>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: 0 }}>
            Send email invitations to add people to <strong style={{ color: "rgba(255,255,255,0.7)" }}>{organization.name}</strong>
          </p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Mail size={16} color="rgba(255,255,255,0.3)" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="email"
            placeholder="colleague@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleInvite()}
            style={{ ...inputStyle, paddingLeft: 36 }}
          />
        </div>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            ...inputStyle,
            flex: "none",
            width: 140,
            cursor: "pointer",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.4)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 12px center",
            paddingRight: 32,
          }}
        >
          <option value="org:member" style={{ background: "#1a1a22" }}>Member</option>
          <option value="org:admin" style={{ background: "#1a1a22" }}>Admin</option>
        </select>
        <button
          onClick={handleInvite}
          disabled={status === "sending" || !email}
          style={{
            padding: "10px 22px",
            borderRadius: 10,
            background: status === "sending" ? "rgba(59,114,240,0.5)" : "#3b72f0",
            color: "#fff",
            border: "none",
            cursor: status === "sending" ? "wait" : "pointer",
            fontWeight: 700,
            fontSize: 14,
            fontFamily: "'Outfit', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.2s",
            boxShadow: "0 4px 16px rgba(59,114,240,0.3)",
            opacity: !email ? 0.5 : 1,
          }}
        >
          <UserPlus size={16} />
          {status === "sending" ? "Sending..." : "Send Invite"}
        </button>
      </div>

      {message && (
        <div style={{
          marginTop: 14,
          padding: "10px 16px",
          borderRadius: 10,
          background: status === "success" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
          border: `1px solid ${status === "success" ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.25)"}`,
          color: status === "success" ? "#10b981" : "#ef4444",
          fontSize: 13,
          fontWeight: 500,
          display: "flex",
          alignItems: "center",
          gap: 8,
          animation: "fadeUp 0.3s ease both",
        }}>
          {status === "success" ? "✓" : "✕"} {message}
        </div>
      )}
    </div>
  );
}

// ─── Add Expense Custom Component ───
// Helper to get a consistent color for a user
const getUserColor = (id: string) => {
  const colors = ["#f97316", "#FF6B6B", "#a78bfa", "#45B7D1", "#34D399", "#F59E0B"];
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

// Helper to get a thematic icon for a group based on its name
const getGroupIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("manali") || n.includes("mountain") || n.includes("hiking") || n.includes("trek"))
    return { Icon: Mountain, color: "#4ECDC4", bg: "rgba(78,205,196,0.15)" };
  if (n.includes("trip") || n.includes("travel") || n.includes("flight") || n.includes("plane"))
    return { Icon: Plane, color: "#3b72f0", bg: "rgba(59,114,240,0.15)" };
  if (n.includes("beach") || n.includes("goa") || n.includes("bali") || n.includes("island"))
    return { Icon: Palmtree, color: "#fbbf24", bg: "rgba(251,191,36,0.15)" };
  if (n.includes("food") || n.includes("dinner") || n.includes("lunch") || n.includes("restaurant") || n.includes("club"))
    return { Icon: Utensils, color: "#f97316", bg: "rgba(249,115,22,0.15)" };
  if (n.includes("home") || n.includes("rent") || n.includes("apartment") || n.includes("flat"))
    return { Icon: Home, color: "#a78bfa", bg: "rgba(167,139,250,0.15)" };
  if (n.includes("car") || n.includes("road") || n.includes("drive"))
    return { Icon: Car, color: "#ef4444", bg: "rgba(239,68,68,0.15)" };
  return { Icon: Users, color: "#6366f1", bg: "rgba(99,102,241,0.15)" };
};

const categories = [
  { id: "food", label: "Food & Drinks", Icon: Utensils, color: "#f97316" },
  { id: "transport", label: "Transport", Icon: Car, color: "#3b72f0" },
  { id: "rent", label: "Rent & Bills", Icon: Home, color: "#a78bfa" },
  { id: "shopping", label: "Shopping", Icon: ShoppingBag, color: "#ec4899" },
  { id: "entertainment", label: "Entertainment", Icon: Film, color: "#8b5cf6" },
  { id: "other", label: "Other", Icon: Wallet, color: "#64748b" },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>
      {children}
    </label>
  );
}

function Field({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

const modalInputBase: React.CSSProperties = {
  width: "100%",
  padding: "11px 16px",
  borderRadius: 10,
  border: "1.5px solid rgba(255,255,255,0.1)",
  background: "rgba(255,255,255,0.05)",
  fontSize: 15,
  color: "#fff",
  fontFamily: "'Outfit', sans-serif",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.18s, box-shadow 0.18s",
};

// ─── Add Expense Custom Component ───
function AddExpenseForm() {
  const { userMemberships, isLoaded: listLoaded, setActive } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });

  const { organization: activeOrg, memberships: activeMemberships, isLoaded: orgLoaded } = useOrganization({
    memberships: {
      pageSize: 50,
    },
  });

  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("other");
  const [groupId, setGroupId] = useState("");
  const [splitPct, setSplitPct] = useState("");
  const [splitWith, setSplitWith] = useState<string[]>([]);
  const [focusedField, setFocus] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  // Sync groupId and members when activeOrg changes
  useEffect(() => {
    if (activeOrg) {
      setGroupId(activeOrg.id);
      // Automatically select all members when switching groups for better UX
      // (Wait for memberships to be loaded)
    }
  }, [activeOrg?.id]);

  useEffect(() => {
    if (activeMemberships?.data && splitWith.length === 0) {
      setSplitWith(activeMemberships.data.map(m => m.publicUserData?.userId || m.id));
    }
  }, [activeMemberships?.data, splitWith.length]);

  const handleGroupChange = async (newGroupId: string) => {
    setGroupId(newGroupId);
    if (setActive) {
      await setActive({ organization: newGroupId });
    }
  };

  const groups = userMemberships?.data?.map(m => m.organization) || [];
  const members = activeMemberships?.data?.map(m => ({
    id: m.publicUserData?.userId || m.id,
    name: m.publicUserData?.firstName ? `${m.publicUserData.firstName} ${m.publicUserData.lastName || ""}` : (m.publicUserData?.identifier || "Unknown"),
    avatar: m.publicUserData?.firstName?.[0] || m.publicUserData?.identifier?.[0] || "?",
    imageUrl: m.publicUserData?.imageUrl,
    color: getUserColor(m.publicUserData?.userId || m.id)
  })) || [];

  const isValid = parseFloat(amount) > 0 && desc.trim().length > 0 && groupId;
  const focusStyle = { border: "1.5px solid #a78bfa", boxShadow: "0 0 0 3px rgba(167,139,250,0.15)" };

  const toggleMember = (id: string) => {
    setSplitWith(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const allSelected = members.length > 0 && members.every(m => splitWith.includes(m.id));

  const handleSave = () => {
    if (!isValid) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
    setAmount(""); setDesc(""); setCategory("other"); setSplitPct(""); setSplitWith([]);
  };

  if (!listLoaded) return <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: 40 }}>Loading groups...</div>;

  return (
    <div style={{ padding: "10px 0" }}>
      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.98) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-card-internal {
          background: #20202c;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.08);
          width: 100%;
          padding: 36px;
          position: relative;
          animation: modalIn 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.08);
          box-shadow: 0 32px 80px rgba(0,0,0,0.45);
        }

        .close-btn-alt {
          position: absolute;
          top: 16px; right: 16px;
          width: 30px; height: 30px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.4);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all 0.15s;
        }
        .close-btn-alt:hover { background: rgba(255,255,255,0.1); color: #fff; }

        .member-row-alt {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 10px;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          cursor: pointer;
          transition: all 0.15s;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.7);
          width: 100%;
          text-align: left;
          margin-bottom: 7px;
        }
        .member-row-alt:last-child { margin-bottom: 0; }
        .member-row-alt.sel {
          border-color: #a78bfa;
          background: rgba(167,139,250,0.1);
          color: #a78bfa;
        }
        .member-row-alt:hover { border-color: rgba(167,139,250,0.3); }

        .save-btn-alt {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
          color: #fff;
          font-size: 16px;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 18px rgba(139,92,246,0.35);
          letter-spacing: 0.1px;
        }
        .save-btn-alt:hover:not(:disabled) {
          background: linear-gradient(135deg, #9775fa 0%, #7c3aed 100%);
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(139,92,246,0.45);
        }
        .save-btn-alt:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .save-btn-alt.ok {
          background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
          box-shadow: 0 4px 18px rgba(52,211,153,0.35);
        }
      `}</style>

      <div className="modal-card-internal">
        {/* Close */}
        <button className="close-btn-alt" onClick={() => { }}>
          <X size={14} />
        </button>

        {/* Header */}
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, fontWeight: 700, color: "#fff", textAlign: "center", marginBottom: 10, letterSpacing: "-0.5px" }}>
          Add an expense
        </h1>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, marginBottom: 28, textAlign: "center" }}>
          Add a new expense to your group. Make sure to select the correct group and fill in the details accurately.
        </p>

        {/* Amount */}
        <Field label="Amount">
          <div style={{ position: "relative" }}>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              style={{ ...modalInputBase, fontSize: 16, fontWeight: 600, ...(focusedField === "amount" ? focusStyle : {}) }}
              onFocus={() => setFocus("amount")}
              onBlur={() => setFocus(null)}
            />
          </div>
        </Field>

        {/* Description */}
        <Field label="Description">
          <textarea
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="What did you pay for?"
            rows={4}
            style={{ ...modalInputBase, resize: "vertical", minHeight: 96, ...(focusedField === "desc" ? focusStyle : {}) }}
            onFocus={() => setFocus("desc")}
            onBlur={() => setFocus(null)}
          />
        </Field>

        {/* Category */}
        <Field label="Category">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {categories.map((cat) => {
              const isSel = category === cat.id;
              const CatIcon = cat.Icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 4px",
                    borderRadius: 12,
                    border: isSel ? `1px solid ${cat.color}` : "1px solid rgba(255,255,255,0.06)",
                    background: isSel ? `${cat.color}15` : "rgba(255,255,255,0.03)",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <CatIcon size={18} color={isSel ? cat.color : "rgba(255,255,255,0.4)"} />
                  <span style={{ fontSize: 10, fontWeight: 600, color: isSel ? "#fff" : "rgba(255,255,255,0.4)" }}>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Field>

        {/* Group */}
        <Field label="Group">
          <div style={{ position: "relative" }}>
            <select
              value={groupId}
              onChange={e => handleGroupChange(e.target.value)}
              style={{ ...modalInputBase, paddingRight: 40, cursor: "pointer", ...(focusedField === "group" ? focusStyle : {}) }}
              onFocus={() => setFocus("group")}
              onBlur={() => setFocus(null)}
            >
              <option value="" disabled style={{ background: "#20202c" }}>Select a group</option>
              {groups.map(g => <option key={g.id} value={g.id} style={{ background: "#20202c" }}>{g.name}</option>)}
            </select>
            <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", fontSize: 11, pointerEvents: "none" }}>⌃⌄</span>
          </div>
        </Field>

        {/* Split Percentage */}
        <Field label="Split Percentage">
          <div style={{ position: "relative" }}>
            <input
              type="number"
              value={splitPct}
              onChange={e => setSplitPct(e.target.value)}
              placeholder="Enter percentage to split"
              min="0" max="100"
              style={{ ...modalInputBase, paddingRight: 36, ...(focusedField === "pct" ? focusStyle : {}) }}
              onFocus={() => setFocus("pct")}
              onBlur={() => setFocus(null)}
            />
            {splitPct && (
              <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", fontSize: 14, pointerEvents: "none" }}>%</span>
            )}
          </div>
        </Field>

        {/* Split with */}
        <Field label="Split with">
          <div>
            {!orgLoaded ? (
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, padding: 10 }}>Loading members...</div>
            ) : members.length === 0 ? (
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, padding: 10 }}>No members in this group</div>
            ) : (
              members.map(m => {
                const sel = splitWith.includes(m.id);
                return (
                  <button key={m.id} onClick={() => toggleMember(m.id)} className={`member-row-alt ${sel ? "sel" : ""}`}>
                    {/* Avatar */}
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#fff", flexShrink: 0, overflow: "hidden" }}>
                      {m.imageUrl ? (
                        <img src={m.imageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : m.avatar}
                    </div>
                    <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</span>
                    {/* Checkbox */}
                    <div style={{ width: 18, height: 18, borderRadius: "50%", border: sel ? "none" : "1.5px solid rgba(255,255,255,0.2)", background: sel ? "linear-gradient(135deg, #a78bfa, #8b5cf6)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
                      {sel && <Check size={10} color="#fff" strokeWidth={2.5} />}
                    </div>
                  </button>
                );
              })
            )}
            {/* Select all */}
            <button
              onClick={() => setSplitWith(allSelected ? [] : members.map(m => m.id))}
              style={{ padding: "6px 0", border: "none", background: "transparent", color: "#a78bfa", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Outfit', sans-serif", marginTop: 4 }}
            >
              {allSelected ? "Deselect all" : "Select all members"}
            </button>
          </div>
        </Field>

        {/* Save */}
        <button
          className={`save-btn-alt ${saved ? "ok" : ""}`}
          onClick={handleSave}
          disabled={!isValid}
        >
          {saved ? "✓ Expense added!" : "Save"}
        </button>

        {/* Bottom links */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {[{ label: "Create group", href: "#" }, { label: "View expenses", href: "#" }].map(item => (
            <a key={item.label} href={item.href} style={{ fontSize: 13, color: "#a78bfa", textDecoration: "none", fontWeight: 500 }}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Members List Custom Component ───
function MembersList() {
  const { organization, memberships, isLoaded } = useOrganization({
    memberships: { pageSize: 50 },
  });

  if (!isLoaded || !organization) return null;

  return (
    <div style={{
      background: "linear-gradient(145deg, rgba(20,20,30,0.95) 0%, rgba(10,10,15,1) 100%)",
      borderRadius: 16,
      border: "1px solid rgba(255,255,255,0.06)",
      padding: "24px 28px",
      overflow: "hidden"
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: "rgba(167,139,250,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1px solid rgba(167,139,250,0.25)",
          }}>
            <Users size={22} color="#a78bfa" />
          </div>
          <div>
            <h4 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}>Group Members</h4>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: 0 }}>Managing {organization.name}</p>
          </div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#a78bfa", background: "rgba(167,139,250,0.15)", padding: "4px 14px", borderRadius: 20, border: "1px solid rgba(167,139,250,0.2)" }}>
          {organization.membersCount} Total
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="premium-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>User ID</th>
              <th>Email Address</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {(memberships?.data || []).map((membership) => {
              const isAdmin = membership.role === "org:admin";
              const user = membership.publicUserData;
              return (
                <tr key={membership.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 10,
                        overflow: "hidden", background: "rgba(255,255,255,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        border: "1px solid rgba(255,255,255,0.1)"
                      }}>
                        {user?.imageUrl ? (
                          <img src={user.imageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <User size={18} color="rgba(255,255,255,0.4)" />
                        )}
                      </div>
                      <span style={{ fontWeight: 600, color: "#fff", fontSize: 14 }}>
                        {user?.firstName} {user?.lastName || ""}
                      </span>
                    </div>
                  </td>
                  <td>
                    <code className="user-id-badge">{user?.userId}</code>
                  </td>
                  <td>
                    <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{user?.identifier}</span>
                  </td>
                  <td>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      padding: "5px 12px", borderRadius: 20,
                      background: isAdmin ? "rgba(245,158,11,0.12)" : "rgba(59,114,240,0.12)",
                      border: `1px solid ${isAdmin ? "rgba(245,158,11,0.25)" : "rgba(59,114,240,0.2)"}`,
                      fontSize: 11, fontWeight: 700, color: isAdmin ? "#f59e0b" : "#3b72f0"
                    }}>
                      {isAdmin ? <Crown size={12} /> : <User size={12} />}
                      {(membership.role.split(":")[1] || membership.role).toUpperCase()}
                    </div>
                  </td>
                  <td>
                    <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 12 }}>
                      {new Date(membership.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {(!memberships?.data || memberships.data.length === 0) && (
          <div style={{ textAlign: "center", padding: "48px", color: "rgba(255,255,255,0.2)", fontSize: 14 }}>
            No members found in this organization.
          </div>
        )}
      </div>
    </div>
  );
}

function UserMembershipList() {
  const { isLoaded: userLoaded, isSignedIn } = useUser();
  const { userMemberships, isLoaded: orgsLoaded, setActive } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });
  const { organization: activeOrg } = useOrganization();

  if (!userLoaded) {
    return <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "20px" }}>Loading...</div>;
  }

  if (!isSignedIn) {
    return (
      <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "30px 20px" }}>
        <p style={{ marginBottom: 12 }}>Please sign in to view and manage your groups.</p>
        <a href="/sign-in" className="btn-signup" style={{ textDecoration: "none" }}>Sign In</a>
      </div>
    );
  }

  if (!orgsLoaded) {
    return <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "20px" }}>Loading your groups...</div>;
  }

  if (!userMemberships?.data?.length) {
    return (
      <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "20px" }}>
        You are not part of any groups yet.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
      <h4 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>
        Your Memberships
      </h4>
      {userMemberships.data.map((membership) => {
        const { Icon: GroupIcon, color: groupColor, bg: groupBg } = getGroupIcon(membership.organization.name);
        return (
          <div
            key={membership.id}
            onClick={() => setActive && setActive({ organization: membership.organization.id })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 16px",
              borderRadius: 14,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.transform = "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.transform = "translateX(0)";
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: groupBg,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${groupColor}40`,
              boxShadow: `0 4px 12px ${groupColor}20`
            }}>
              <GroupIcon size={20} color={groupColor} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: 0 }}>{membership.organization.name}</p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: 0, textTransform: "capitalize" }}>{membership.role.split(":")[1] || membership.role}</p>
            </div>
            {activeOrg?.id === membership.organization.id && (
              <div style={{
                padding: "4px 10px", borderRadius: 20,
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                color: "#10b981", fontSize: 11, fontWeight: 700
              }}>
                Active
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function SplitWiselyLanding() {
  const router = useRouter();
  const { organization, isLoaded } = useOrganization();
  const [orgTab, setOrgTab] = useState<"groups" | "create" | "invite" | "members" | "settings" | "expense">("groups");

  const orgTabs = [
    { key: "groups" as const, label: "My Groups", icon: List, color: "#4ECDC4" },
    { key: "create" as const, label: "Create Group", icon: PlusCircle, color: "#f97316" },
    { key: "expense" as const, label: "Add Expense", icon: ReceiptText, color: "#f59e0b", requiresOrg: false },
    { key: "invite" as const, label: "Invite Members", icon: UserPlus, color: "#3b72f0", requiresOrg: true },
    { key: "members" as const, label: "Members", icon: Users, color: "#a78bfa", requiresOrg: true },
    { key: "settings" as const, label: "Settings", icon: Settings, color: "#6b7280", requiresOrg: true },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#1a1a22",
      fontFamily: "'Outfit', 'Helvetica Neue', sans-serif",
      color: "#fff",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fu { animation: fadeUp 0.5s ease both; }
        .fu1 { animation-delay: 0.05s; }
        .fu2 { animation-delay: 0.12s; }
        .fu3 { animation-delay: 0.20s; }

        .floating-glow {
          position: fixed;
          width: 50vw;
          height: 50vw;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          z-index: 0;
          pointer-events: none;
          animation: float 20s infinite alternate;
        }
        @keyframes float {
          from { transform: translate(-10%, -10%) rotate(0deg); }
          to { transform: translate(10%, 10%) rotate(45deg); }
        }
        
        .logo-pulse {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(59,114,240,0.4); }
          70% { box-shadow: 0 0 0 10px rgba(59,114,240,0); }
          100% { box-shadow: 0 0 0 0 rgba(59,114,240,0); }
        }

        .nav-a {
          color: rgba(255,255,255,0.65);
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          padding: 7px 16px;
          border-radius: 8px;
          transition: color 0.15s, background 0.15s;
          font-family: 'Outfit', sans-serif;
        }
        .nav-a:hover { color:#fff; background: rgba(255,255,255,0.07); }
        .feat-card {
          border-radius: 20px;
          overflow: hidden;
          background: rgba(32, 32, 44, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.08);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .feat-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 30px 70px rgba(0,0,0,0.6), 0 0 30px rgba(59,114,240,0.2);
          border-color: rgba(59,114,240,0.4);
        }
        .btn-signup {
          display: inline-flex;
          align-items: center;
          padding: 8px 20px;
          border-radius: 9px;
          background: #3b72f0;
          color: #fff;
          font-weight: 700;
          font-size: 13px;
          text-decoration: none;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          border: none;
          transition: background 0.15s;
        }
        .btn-signup:hover { background: #2558d8; }
        .btn-get {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 26px;
          border-radius: 10px;
          background: #3b72f0;
          color: #fff;
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          border: none;
          box-shadow: 0 6px 24px rgba(59,114,240,0.45);
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .btn-get:hover { background: #2558d8; transform: translateY(-1px); box-shadow: 0 10px 32px rgba(59,114,240,0.55); }
        .btn-login {
          display: inline-flex;
          align-items: center;
          padding: 8px 20px;
          border-radius: 9px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-weight: 600;
          font-size: 13px;
          text-decoration: none;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          transition: background 0.15s;
        }
        .btn-login:hover { background: rgba(255,255,255,0.14); }
        .org-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          color: rgba(255,255,255,0.45);
          font-size: 13px;
          font-weight: 600;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .org-tab:hover {
          color: rgba(255,255,255,0.8);
          background: rgba(255,255,255,0.05);
        }
        .org-tab.active {
          color: #fff;
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.12);
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }
        .premium-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          margin-top: 8px;
        }
        .premium-table th {
          text-align: left;
          padding: 16px;
          color: rgba(255,255,255,0.3);
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .premium-table td {
          padding: 20px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.02);
          vertical-align: middle;
          transition: background 0.2s;
        }
        .premium-table tr:hover td {
          background: rgba(255,255,255,0.02);
        }
        .user-id-badge {
          font-family: inherit;
          font-size: 11px;
          color: #a78bfa;
          background: rgba(167,139,250,0.08);
          padding: 4px 10px;
          border-radius: 8px;
          border: 1px solid rgba(167,139,250,0.12);
          font-weight: 600;
        }
      `}</style>

      <div className="floating-glow" style={{ top: '-10%', left: '-10%', background: '#3b72f0' }} />
      <div className="floating-glow" style={{ bottom: '-10%', right: '-10%', background: '#a78bfa', animationDelay: '-10s' }} />

      {/* ─── Navbar ─── */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        height: 54,
        background: "rgba(20,20,30,0.96)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="logo-pulse" style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #3b72f0, #a78bfa)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap size={18} color="#fff" fill="#fff" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.8px", background: "linear-gradient(to right, #fff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Hisaab</span>
        </div>
        {/* Links */}
        <div style={{ display: "flex", gap: 0 }}>
          <a href="/" className="nav-a" style={{ fontSize: 13 }}>Home</a>
          <a href="#" className="nav-a" style={{ fontSize: 13 }}>Explore</a>
          <a href="/group" className="nav-a" style={{ fontSize: 13 }}>Create</a>
        </div>
        {/* Auth */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <OrganizationSwitcher
            appearance={{
              variables: {
                colorText: "white",
                colorTextOnPrimaryBackground: "white",
              },
              elements: {
                rootBox: { display: "flex" },
                organizationSwitcherTrigger: { color: "white" },
              }
            }}
          />
          <a href="/sign-up" className="btn-signup">Sign up</a>
          <a href="/sign-in" className="btn-login">Log in</a>
          <CustomUserButton />
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <div style={{ maxWidth: 960, margin: "20px auto 0", padding: "0 18px" }} className="fu">
        <div style={{
          position: "relative",
          borderRadius: 20,
          overflow: "hidden",
          minHeight: 380,
          display: "flex",
          alignItems: "flex-end",
        }}>
          {/* SVG photo-style background */}
          <HeroBackground />

          {/* Dark gradient overlay — left readable, right shows image */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(10,10,18,0.90) 0%, rgba(10,10,18,0.65) 40%, rgba(10,10,18,0.15) 70%, rgba(10,10,18,0.3) 100%)",
          }} />
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 160,
            background: "linear-gradient(to top, rgba(10,10,18,0.75) 0%, transparent 100%)",
          }} />

          {/* Hero text */}
          <div style={{ position: "relative", zIndex: 5, padding: "0 40px 40px", maxWidth: 580 }}>
            <h1 style={{
              fontSize: "clamp(28px,4.5vw,48px)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              marginBottom: 16,
              textShadow: "0 10px 40px rgba(0,0,0,0.4)",
            }}>
              Master your shared <br />
              <span style={{
                background: "linear-gradient(135deg, #3b72f0, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 10px rgba(59,114,240,0.3))"
              }}>Hisaab</span> with friends
            </h1>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 28, lineHeight: 1.6, maxWidth: 420 }}>
              Track shared expenses and settle up in a single tap. Group trips, dinners, or flat living — handled effortlessly.
            </p>
            <a className="btn-get" href="#org-management">Get Started <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>

      {/* ─── Why use section ─── */}
      <div style={{ maxWidth: 960, margin: "48px auto 0", padding: "0 18px" }}>
        <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, color: "#fff", marginBottom: 24, letterSpacing: "-0.3px" }} className="fu fu1">
          Why use Split?
        </h2>

        {/* 3 feature cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 56 }}>
          {features.map(({ Icon, title, description, iconColor, iconBg, bgGrad, border, pattern }, i) => (
            <div key={title} className={`feat-card fu fu${i + 1}`}>
              {/* Illustration area with big Lucide icon */}
              <div style={{
                height: 190,
                position: "relative",
                overflow: "hidden",
                background: bgGrad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                {/* Subtle dot grid */}
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: `radial-gradient(circle, ${iconColor}22 1px, transparent 1px)`,
                  backgroundSize: "22px 22px",
                }} />

                {/* SVG scene illustration */}
                <div style={{ position: "absolute", inset: 0 }}>
                  {pattern === "cars" && <CarsSVG color={iconColor} />}
                  {pattern === "dining" && <DiningSVG color={iconColor} />}
                  {pattern === "faces" && <FacesSVG color={iconColor} />}
                </div>

                {/* Large watermark icon */}
                <Icon
                  size={110}
                  color={iconColor}
                  strokeWidth={0.8}
                  style={{ position: "absolute", opacity: 0.08 }}
                />

                {/* Centered icon badge */}
                <div style={{
                  position: "relative", zIndex: 4,
                  width: 60, height: 60, borderRadius: 16,
                  background: iconBg,
                  border: `1.5px solid ${border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 8px 32px ${iconColor}33`,
                  backdropFilter: "blur(6px)",
                }}>
                  <Icon size={28} color={iconColor} strokeWidth={1.8} />
                </div>

                {/* Bottom fade */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 70,
                  background: "linear-gradient(to top, #20202c 0%, transparent 100%)",
                }} />
              </div>

              {/* Text */}
              <div style={{ padding: "16px 18px 22px" }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 6, letterSpacing: "-0.1px" }}>
                  {title}
                </h3>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, fontWeight: 400 }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Organization Management (Groups) ─── */}
      <div id="org-management" style={{ maxWidth: 960, margin: "48px auto 0", padding: "0 18px" }}>
        {/* Section Header */}
        <div style={{ marginBottom: 28 }} className="fu">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: "linear-gradient(135deg, rgba(59,114,240,0.2), rgba(167,139,250,0.2))",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "1px solid rgba(59,114,240,0.2)",
            }}>
              <Users size={22} color="#3b72f0" />
            </div>
            <div>
              <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.3px", margin: 0 }}>
                Manage Your Groups
              </h2>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: 0, marginTop: 2 }}>
                Create groups, invite friends & family, and manage your expense circles
              </p>
            </div>
          </div>

          {/* Active Org indicator */}
          {organization && (
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 20,
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.2)",
              fontSize: 12,
              fontWeight: 600,
              color: "#10b981",
              marginTop: 8,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px rgba(16,185,129,0.5)" }} />
              Active Group: {organization.name} · {organization.membersCount} member{organization.membersCount !== 1 ? "s" : ""}
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          gap: 6,
          marginBottom: 24,
          overflowX: "auto",
          padding: "4px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          {orgTabs.map(({ key, label, icon: TabIcon, color, requiresOrg }) => (
            <button
              key={key}
              className={`org-tab ${orgTab === key ? "active" : ""}`}
              onClick={() => setOrgTab(key)}
              disabled={requiresOrg && !organization}
              title={requiresOrg && !organization ? "Select or create a group first" : undefined}
            >
              <TabIcon size={16} color={orgTab === key ? color : undefined} />
              {label}
            </button>
          ))}
        </div>

        {orgTab === "groups" && (
          <div style={{
            background: "#20202c",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            padding: 28,
            minHeight: 200,
          }}>
            <UserMembershipList />
          </div>
        )}

        {/* ── Create Group Tab ── */}
        {orgTab === "create" && (
          <div style={{
            background: "#20202c",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            padding: 28,
            minHeight: 200,
          }}>
            <CreateOrganization
              afterCreateOrganizationUrl="/group"
              appearance={{
                variables: {
                  colorText: "white",
                  colorTextSecondary: "rgba(255,255,255,0.6)",
                  colorInputText: "white",
                  colorInputBackground: "rgba(255,255,255,0.05)",
                },
                elements: {
                  rootBox: { width: "100%" },
                  card: { background: "transparent", border: "none", boxShadow: "none" },
                  headerTitle: { color: "white" },
                  headerSubtitle: { color: "rgba(255,255,255,0.6)" },
                  formFieldLabel: { color: "white" },
                }
              }}
            />
          </div>
        )}

        {/* ── Invite Members Tab ── */}
        {orgTab === "invite" && organization && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <InviteMembersForm />
            <MembersList />
          </div>
        )}

        {/* ── Add Expense Tab ── */}
        {orgTab === "expense" && (
          <AddExpenseForm />
        )}

        {/* ── Members Tab ── */}
        {orgTab === "members" && organization && (
          <MembersList />
        )}

        {/* ── Settings Tab ── */}
        {orgTab === "settings" && organization && (
          <div style={{
            background: "#20202c",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            padding: 28,
            minHeight: 200,
          }}>
            <OrganizationProfile
              appearance={{
                variables: {
                  colorText: "white",
                  colorTextSecondary: "rgba(255,255,255,0.6)",
                  colorInputText: "white",
                },
                elements: {
                  rootBox: { width: "100%" },
                  card: { background: "transparent", border: "none", boxShadow: "none" },
                  navbar: { background: "transparent" },
                  pageScrollBox: { background: "transparent" },
                }
              }}
            />
          </div>
        )}

        {/* No org selected message for tabs that require org */}
        {(orgTab === "invite" || orgTab === "members" || orgTab === "settings") && !organization && (
          <div style={{
            background: "#20202c",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.07)",
            padding: "48px 28px",
            textAlign: "center",
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "rgba(255,255,255,0.05)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: 16,
            }}>
              <Users size={24} color="rgba(255,255,255,0.3)" />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
              No group selected
            </h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", maxWidth: 400, margin: "0 auto", lineHeight: 1.6 }}>
              Select an existing group from the <strong style={{ color: "rgba(255,255,255,0.6)" }}>My Groups</strong> tab or create a new one from the <strong style={{ color: "rgba(255,255,255,0.6)" }}>Create Group</strong> tab to get started.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20 }}>
              <button
                className="org-tab active"
                onClick={() => setOrgTab("groups")}
                style={{ background: "rgba(78,205,196,0.1)", borderColor: "rgba(78,205,196,0.25)" }}
              >
                <List size={16} color="#4ECDC4" /> My Groups
              </button>
              <button
                className="org-tab active"
                onClick={() => setOrgTab("create")}
                style={{ background: "rgba(249,115,22,0.1)", borderColor: "rgba(249,115,22,0.25)" }}
              >
                <PlusCircle size={16} color="#f97316" /> Create Group
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Footer ─── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "22px 28px",
        textAlign: "center",
        background: "rgba(14,14,20,0.6)",
      }}>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.22)" }}>
          By using Hisaab, you agree to our{" "}
          <a href="#" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "underline" }}>Terms of Service</a>
          {" "}and{" "}
          <a href="#" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "underline" }}>Privacy Policy</a>
        </p>
      </footer>

      {/* ─── Floating Attractive Box ─── */}
      <div style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 1000,
        padding: "16px 24px",
        background: "linear-gradient(135deg, rgba(59,114,240,0.9) 0%, rgba(167,139,250,0.9) 100%)",
        backdropFilter: "blur(12px)",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 10px 40px rgba(59,114,240,0.4), inset 0 0 20px rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
      }}>
        <span style={{
          fontSize: "18px",
          fontWeight: "800",
          color: "#fff",
          letterSpacing: "-0.3px",
          textShadow: "0 2px 4px rgba(0,0,0,0.2)",
          fontFamily: "'Outfit', sans-serif"
        }}>
          Ladai Mat Karo, <span style={{ color: "#ffd700" }}>Hisaab Karo</span>
        </span>
      </div>
    </div >
  );
}
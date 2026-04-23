"use client";

import { useOrganization, useUser, OrganizationSwitcher } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Users,
    ReceiptText,
    ArrowLeft,
    ArrowRight,
    BadgeDollarSign,
    Search,
    Filter,
    Download,
    X,
    Check
} from "lucide-react";
import ClerkUserButton from "../../../components/ClerkUserButton";

const GROUPS = [
    { id: "g1", name: "Coby's Concert" },
    { id: "g2", name: "Paris Trip 2025" },
    { id: "g3", name: "Lunch Club" },
];

const MEMBERS = {
    g1: [
        { id: "m1", name: "You", avatar: "YO", color: "#f97316" },
        { id: "m2", name: "Alex Chen", avatar: "AC", color: "#FF6B6B" },
        { id: "m3", name: "Maya Patel", avatar: "MP", color: "#a78bfa" },
        { id: "m4", name: "Jordan Lee", avatar: "JL", color: "#45B7D1" },
    ],
    g2: [
        { id: "m1", name: "You", avatar: "YO", color: "#f97316" },
        { id: "m5", name: "Sam Rivera", avatar: "SR", color: "#34D399" },
        { id: "m6", name: "Priya Singh", avatar: "PS", color: "#F59E0B" },
    ],
    g3: [
        { id: "m1", name: "You", avatar: "YO", color: "#f97316" },
        { id: "m2", name: "Alex Chen", avatar: "AC", color: "#FF6B6B" },
    ],
};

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

function AddExpenseForm({ onSuccess }: { onSuccess: () => void }) {
    const [amount, setAmount] = useState("");
    const [desc, setDesc] = useState("");
    const [groupId, setGroupId] = useState("g1");
    const [splitPct, setSplitPct] = useState("");
    const [splitWith, setSplitWith] = useState<string[]>([]);
    const [focusedField, setFocus] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);

    const members = MEMBERS[groupId as keyof typeof MEMBERS] || [];
    const isValid = parseFloat(amount) > 0 && desc.trim().length > 0;

    const focusStyle = { borderColor: "#a78bfa", boxShadow: "0 0 0 3px rgba(167,139,250,0.15)" };

    const toggleMember = (id: string) => {
        setSplitWith(prev =>
            prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
        );
    };

    const allSelected = members.length > 0 && members.every(m => splitWith.includes(m.id));

    const handleSave = () => {
        if (!isValid) return;
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            onSuccess();
            setAmount(""); setDesc(""); setSplitPct(""); setSplitWith([]);
        }, 2000);
    };

    return (
        <div style={{
            background: "rgba(30, 30, 45, 0.4)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 24,
            padding: 32,
        }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24, color: "#fff" }}>Add Expense</h3>

            <Field label="Amount">
                <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", fontSize: 16, fontWeight: 600, pointerEvents: "none" }}>$</span>
                    <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        placeholder="0.00"
                        style={{ ...modalInputBase, paddingLeft: 30, fontSize: 16, fontWeight: 600, ...(focusedField === "amount" ? focusStyle : {}) }}
                        onFocus={() => setFocus("amount")}
                        onBlur={() => setFocus(null)}
                    />
                </div>
            </Field>

            <Field label="Description">
                <input
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                    placeholder="What did you pay for?"
                    style={{ ...modalInputBase, ...(focusedField === "desc" ? focusStyle : {}) }}
                    onFocus={() => setFocus("desc")}
                    onBlur={() => setFocus(null)}
                />
            </Field>

            <Field label="Split with">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {members.map(m => {
                        const sel = splitWith.includes(m.id);
                        return (
                            <button
                                key={m.id}
                                onClick={() => toggleMember(m.id)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "8px 12px",
                                    borderRadius: 12,
                                    border: sel ? "1px solid #a78bfa" : "1px solid rgba(255,255,255,0.1)",
                                    background: sel ? "rgba(167,139,250,0.1)" : "rgba(255,255,255,0.03)",
                                    color: sel ? "#a78bfa" : "rgba(255,255,255,0.6)",
                                    cursor: "pointer",
                                    transition: "all 0.15s",
                                    fontSize: 13,
                                }}
                            >
                                <div style={{ width: 22, height: 22, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: "#fff" }}>
                                    {m.avatar}
                                </div>
                                {m.name}
                            </button>
                        );
                    })}
                </div>
            </Field>

            <button
                onClick={handleSave}
                disabled={!isValid || saved}
                style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: 14,
                    background: saved ? "#10b981" : "linear-gradient(135deg, #a78bfa, #8b5cf6)",
                    color: "#fff",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    transition: "all 0.3s",
                    boxShadow: "0 10px 25px rgba(139, 92, 246, 0.2)",
                }}
            >
                {saved ? <><Check size={20} /> Saved!</> : "Save Expense"}
            </button>
        </div>
    );
}

export default function GroupDashboard() {
    const { id } = useParams();
    const router = useRouter();
    const { organization, isLoaded } = useOrganization();
    const [expenses, setExpenses] = useState<{ id: string, desc: string, amount: number, date: string, payer: string }[]>([]);

    useEffect(() => {
        setExpenses([
            { id: "1", desc: "Starbucks Coffee", amount: 12.50, date: "Today, 10:30 AM", payer: "You" },
            { id: "2", desc: "Uber to Airport", amount: 45.00, date: "Yesterday", payer: "Sarah J." },
        ]);
    }, []);

    if (!isLoaded) return null;

    const handleBack = () => router.push("/");

    return (
        <div style={{
            minHeight: "100vh",
            background: "#0c0c14",
            color: "#fff",
            fontFamily: "'Outfit', sans-serif",
        }}>
            <nav style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 40px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                background: "rgba(12, 12, 20, 0.8)",
                backdropFilter: "blur(20px)",
                position: "sticky",
                top: 0,
                zIndex: 100,
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <button onClick={handleBack} style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{organization?.name || "Group Dashboard"}</h1>
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: 0 }}>ID: {id}</p>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                    <OrganizationSwitcher />
                    <ClerkUserButton />
                </div>
            </nav>

            <main style={{ maxWidth: 1200, margin: "40px auto", padding: "0 40px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40 }}>
                    <div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
                            <h2 style={{ fontSize: 28, fontWeight: 800 }}>Expenses</h2>
                            <div style={{ display: "flex", gap: 12 }}>
                                <div style={{ position: "relative" }}>
                                    <Search size={16} color="rgba(255,255,255,0.3)" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                                    <input placeholder="Search..." style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: 12, padding: "10px 16px 10px 40px", color: "#fff", outline: "none" }} />
                                </div>
                            </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            {expenses.map(exp => (
                                <div key={exp.id} style={{ padding: 24, borderRadius: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                                        <div style={{ width: 50, height: 50, borderRadius: 14, background: "rgba(245, 158, 11, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <ReceiptText size={24} color="#f59e0b" />
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 4px 0" }}>{exp.desc}</h4>
                                            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: 0 }}>Paid by {exp.payer} • {exp.date}</p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <div style={{ fontSize: 20, fontWeight: 800 }}>${exp.amount.toFixed(2)}</div>
                                        <div style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>Split equally</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                        <AddExpenseForm onSuccess={() => {
                            const newExp = { id: Date.now().toString(), desc: "New Expense", amount: 0, date: "Just now", payer: "You" };
                            setExpenses(prev => [newExp, ...prev]);
                        }} />
                    </div>
                </div>
            </main>
        </div>
    );
}

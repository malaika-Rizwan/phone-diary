"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

/* icons unchanged */
const emailIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const lockIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="5" y="11" width="14" height="10" rx="2" ry="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Invalid credentials");
      }

      // ✅ Token is stored in httpOnly cookie by backend
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };




  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#2b1f44,#0a1320,#121a2e)", color: "white" }}>
      <div style={{ padding: "3%" }}>
        <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "#c7d2fe", cursor: "pointer" }}>
          ← Back
        </button>
      </div>

      <div style={{ maxWidth: "360px", margin: "0 auto", padding: "24px", background: "rgba(255,255,255,0.05)", borderRadius: "16px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>Welcome Back</h1>
        <p style={{ textAlign: "center", marginBottom: "30px", color: "#e0e7ff" }}>
          Sign in to continue your journey
        </p>

        {/* Email */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Email</label>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>
              {emailIcon}
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: "26px" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Password</label>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>
              {lockIcon}
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>
        {error && (
          <p
            style={{
              color: "#f87171",
              marginBottom: "12px",
              textAlign: "center",
              fontSize: "14px",
            }}
          >
            {error}
          </p>
        )}


        <button
  onClick={handleLogin}
  disabled={loading}
  style={{
    width: "100%",
    padding: "14px",
    borderRadius: "9999px",
    border: "none",
    background: "linear-gradient(90deg,#7c3aed,#2563eb)",
    color: "white",
    fontWeight: 600,
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.7 : 1,
  }}
>
  {loading ? "Signing In..." : "Sign In"}
</button>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <button onClick={() => router.push("/signup")} style={{ background: "none", border: "none", color: "#7c3aed", cursor: "pointer" }}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "6px",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.15)",
  backgroundColor: "rgba(255,255,255,0.06)",
  color: "white",
  outline: "none",
};

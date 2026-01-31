"use client";
import React from "react";
import { useRouter } from "next/navigation";


const userIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#7c3aed"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
    <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
  </svg>
);

const emailIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#7c3aed"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const lockIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#7c3aed"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" ry="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export default function SignupPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const router = useRouter();
  const handleSignup = async () => {
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Signup failed");
      }

      // ✅ Success → redirect
      router.push("/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #2b1f44, #0a1320, #121a2e, #2f2443, #211a34)",
        color: "white",
        position: "relative",
        paddingBottom: "40px",
      }}
    >
      <div style={{ padding: "3%" }}>
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            color: "#c7d2fe",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>
      </div>

      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "12px",
          padding: "6px",
          display: "inline-flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "0 auto 20px",
          width: "42px",
          height: "42px",
          color: "#7c3aed",
          textAlign: "center",
          position: "relative",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6v13M12 6v13M21 6v13" />
        </svg>
      </div>

      <div
        style={{
          maxWidth: "360px",
          margin: "0 auto",
          padding: "2% 5.5%",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "16px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            fontSize: "38px",
            fontWeight: "600",
            marginBottom: "10px",
            textAlign: "center",
            color: "white",
            textShadow: "0 0 8px rgba(0,0,0,0.5)",
          }}
        >
          Create Account
        </h1>

        <p
          style={{
            fontWeight: "bold",
            fontSize: "15px",
            marginBottom: "32px",
            color: "#e0e7ff",
            textAlign: "center",
          }}
        >
          Start your journaling journey today
        </p>

        {/* Full Name */}
        <div style={{ marginBottom: "22px", position: "relative" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Full Name</label>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              {userIcon}
            </div>
            <input
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>

        {/* Email */}
        <div style={{ marginBottom: "22px", position: "relative" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Email</label>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              {emailIcon}
            </div>
            <input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: "22px", position: "relative" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Password</label>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              {lockIcon}
            </div>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }

              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>

        {/* Confirm Password */}
        <div style={{ marginBottom: "22px", position: "relative" }}>
          <label style={{ fontSize: "14px", color: "#c7d2fe" }}>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            >
              {lockIcon}
            </div>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }

              style={{ ...inputStyle, paddingLeft: "40px" }}
            />
          </div>
        </div>

        {/* Terms checkbox */}
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            marginBottom: "24px",
            color: "#c7d2fe",
          }}
        >
          <input type="checkbox" required />
          I agree to the{" "}
          <a
            href="#"
            style={{ color: "#7c3aed", textDecoration: "underline", marginLeft: "4px" }}
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" style={{ color: "#7c3aed", textDecoration: "underline" }}>
            Privacy Policy
          </a>
        </label>
        {error && (
          <p style={{ color: "#f87171", marginBottom: "12px", textAlign: "center" }}>
            {error}
          </p>
        )}


        <button
          onClick={handleSignup}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "9999px",
            border: "none",
            background: "linear-gradient(90deg,#7c3aed,#2563eb)",
            color: "white",
            fontWeight: "600",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>


        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#c7d2fe",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            style={{
              background: "none",
              border: "none",
              color: "#7c3aed",
              cursor: "pointer",
              fontWeight: "700",
              textDecoration: "underline",
              padding: 0,
              fontSize: "14px",
            }}
          >
            Sign In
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
  fontSize: "15px",
};

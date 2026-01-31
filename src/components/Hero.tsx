"use client";
import React from "react";
import { useRouter } from "next/navigation";




function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        borderRadius: "1rem",
        padding: "1rem 1.5rem",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        color: "white",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column", // stack vertically
        alignItems: "flex-start", // left align everything
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        width: "260px", // fixed width for all cards
        minHeight: "160px",
      }}
      onMouseEnter={(e) => {
        const card = e.currentTarget;
        card.style.transform = "translateY(-6px)";
        card.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        const card = e.currentTarget;
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
      }}
    >
      <div
        style={{
          color: "#7c3aed",
          fontSize: "32px",
          marginBottom: "12px",
          alignSelf: "flex-start", // icon top-left corner
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontWeight: 600,
          fontSize: "1.125rem",
          marginBottom: "0.5rem",
          color: "white",
          textAlign: "left",
          width: "100%",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "white",
          fontSize: "0.875rem",
          lineHeight: "1.4",
          margin: 0,
          textAlign: "left",
          width: "100%",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default function Hero() {
  const router = useRouter();
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, #2b1f44, #0a1320, #121a2e, #2f2443, #211a34)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        padding: "24px",
        textAlign: "center",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Book Icon wrapper */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "12px",
          padding: "6px",
          display: "inline-flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "6px",
          width: "42px",
          height: "42px",
          color: "#7c3aed",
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
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6l0 13" />
          <path d="M12 6l0 13" />
          <path d="M21 6l0 13" />
        </svg>
      </div>

      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          marginBottom: "16px",
          padding: "10px 20px",
          borderRadius: "8px",
          color: "white",
          textShadow: "0 0 8px rgba(0,0,0,0.5)",
        }}
      >
        Phone Diary
      </h1>

      <p
        style={{
          fontWeight: "bold",
          fontSize: "18px",
          marginBottom: "24px",
          maxWidth: "600px",
          color: "#e0e7ff",
        }}
      >
        Your thoughts, secured in the future.
      </p>

      <p
        style={{
          fontSize: "16px",
          marginBottom: "32px",
          maxWidth: "600px",
          color: "#cbd5e1",
        }}
      >
        A minimal, beautiful space for your daily reflection. Capture moments,
        track emotions, and unlock insights from your personal journey.
      </p>

  {/* Buttons */}
<div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>

  {/* Start Writing → Login */}
  <button
    onClick={() => router.push("/login")}
    style={{
      padding: "12px 28px",
      borderRadius: "9999px",
      background: "linear-gradient(90deg, #7c3aed 0%, #2563eb 100%)",
      color: "white",
      fontWeight: 600,
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "16px",
      boxShadow: "0 4px 12px rgba(124, 58, 237, 0.5)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = "scale(1.05)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(124, 58, 237, 0.7)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 4px 12px rgba(124, 58, 237, 0.5)";
    }}
  >
    Start Writing
  </button>

  {/* Sign In → Signup */}
  <button
    onClick={() => router.push("/signup")}
    style={{
      padding: "12px 28px",
      borderRadius: "9999px",
      backgroundColor: "transparent",
      color: "white",
      fontWeight: 600,
      border: "2px solid white",
      cursor: "pointer",
      fontSize: "16px",
      transition: "background-color 0.3s ease, color 0.3s ease",
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.backgroundColor = "white";
      e.currentTarget.style.color = "#2563eb";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.backgroundColor = "transparent";
      e.currentTarget.style.color = "white";
    }}
  >
    Sign In
  </button>

</div>


      {/* Cards Section */}
      <div
        style={{
          marginTop: "64px",
          display: "flex",
          gap: "24px",
          maxWidth: "900px",
          width: "100%",
          justifyContent: "center",
        }}
      >
        <FeatureCard
          title="Private & Secure"
          description="Your thoughts remain yours, encrypted and protected."
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path stroke="none" d="M0 0h24v24H0z" />
              <path d="M5 13a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2-2v-6" />
              <path d="M11 16a1 1 0 1 0 2 0" />
              <path d="M8 11v-4a4 4 0 1 1 8 0v4" />
            </svg>
          }
        />
        <FeatureCard
          title="AI Insights"
          description="Discover patterns and growth in your reflections."
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path stroke="none" d="M0 0h24v24H0z" />
              <path d="M13 7c1.2-.4 2.4-.9 3-2.5.2-.4.4-.9.5-1.5.2.6.4 1.1.5 1.5.6 1.6 1.8 2.1 3 2.5-1.2.4-2.4.9-3 2.5-.2.4-.4.9-.5 1.5-.2-.6-.4-1.1-.5-1.5-.6-1.6-1.8-2.1-3-2.5" />
              <path d="M3 14c3-1 5-3 6-6 1 3 3 5 6 6-3 1-5 3-6 6-1-3-3-5-6-6" />
            </svg>
          }
        />
        <FeatureCard
          title="Lightning Fast"
          description="Capture thoughts instantly, sync seamlessly."
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path stroke="none" d="M0 0h24v24H0z" />
              <path d="M13 3v7h6l-8 11v-7h-6z" />
            </svg>
          }
        />
      </div>
    </div>
  );
}

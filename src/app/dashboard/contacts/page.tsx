export default function Contacts() {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        justifyContent: "center",
        padding: "0px",
        color: "white",
      }}
    >
      {/* Wrapper divs each 30% width */}
      <div
        style={{
          flex: "0 0 30%",
          backgroundColor: "rgba(63, 62, 62, 0.15)",
          borderRadius: "12px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        {/* Text container */}
        <div style={{ flex: "1" }}>
          <p style={{ margin: "0", fontWeight: "600" }}>Total contacts</p>
          <p style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "700" }}>5</p>
        </div>

        {/* Icon container with wider width for bigger icon */}
        <div style={{ width: "9%" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7D3A8F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M5 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
            <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
          </svg>
        </div>
      </div>

      <div
        style={{
          flex: "0 0 30%",
          backgroundColor: "rgba(63, 62, 62, 0.15)",
          borderRadius: "12px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ flex: "1" }}>
          <p style={{ margin: "0", fontWeight: "600" }}>Work contacts</p>
          <p style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "700" }}>2</p>
        </div>
        <div style={{ width: "9%" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#24a8bf"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
          </svg>
        </div>
      </div>

      <div
        style={{
          flex: "0 0 30%",
          backgroundColor: "rgba(63, 62, 62, 0.15)",
          borderRadius: "12px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ flex: "1" }}>
          <p style={{ margin: "0", fontWeight: "600" }}>Personal contacts</p>
          <p style={{ margin: "4px 0 0", fontSize: "24px", fontWeight: "700" }}>2</p>
        </div>
        <div style={{ width: "9%" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7D3A8F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
            <path d="M3 7l9 6l9 -6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

"use client";
import React, { useState } from "react";

export type Contact = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  category?: string;
};

type Props = {
  contacts: Contact[];
  onDelete: (_id: string) => void;
  onEdit: (contact: Contact) => void;
};




export default function ContactList({ contacts,
  onDelete,
  onEdit,
}: Props) {
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const saveEdit = () => {
    if (!editingContact) return;

    onEdit(editingContact);
    setEditingContact(null);
  };

  return (
    <>
      {/* TABLE */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 2fr 3fr 3fr 2fr 1fr",
          gap: "12px",
          color: "white",
          padding: "16px",
        }}
      >
        {["Name", "Phone", "Email", "Address", "Category", "Action"].map((h) => (
          <div
            key={h}
            style={{
              background: "rgba(255,255,255,0.15)",
              padding: "12px",
              borderRadius: "10px",
              fontWeight: 700,
            }}
          >
            {h}
          </div>
        ))}

        {contacts.map((c) => (
          <React.Fragment key={c._id}>

            <div>{c.name}</div>
            <div>{c.phone}</div>
            <div>{c.email}</div>
            <div>{c.address}</div>
            <div>{c.category}</div>

            {/* ACTION ICONS */}
            <div
              style={{ display: "flex", gap: "12px", justifyContent: "center" }}
            >
              {/* EDIT */}
              <svg
                onClick={() => setEditingContact(c)}
                width="20"
                height="20"
                stroke="#24a8bf"
                fill="none"
                strokeWidth="2"
                style={{ cursor: "pointer" }}
              >
                <path d="M4 20h4l10.5-10.5a2.8 2.8 0 1 0-4-4L4 16v4" />
              </svg>

              {/* DELETE */}
              <svg onClick={() => onDelete(c._id)}

                width="20"
                height="20"
                stroke="red"
                fill="none"
                strokeWidth="2"
                style={{ cursor: "pointer" }}
              >
                <path d="M4 7h16" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* ---------- EDIT MODAL ---------- */}
      {editingContact && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            alignItems: "left",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              width: "350px",
              background: "rgba(0, 0, 0, 0.15)",
              padding: "28px",
              borderRadius: "18px",
              color: "white",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* CLOSE */}
            <button
              onClick={() => setEditingContact(null)}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "none",
                border: "none",
                color: "#c7d2fe",
                cursor: "pointer",
                fontSize: "20px",
                fontWeight: "bold",
              }}
              aria-label="Close edit contact modal"
            >
              ✕
            </button>

            <h2 style={{ textAlign: "left", marginBottom: "6px" }}>
              Edit Contact
            </h2>
            <p
              style={{
                textAlign: "left",
                marginBottom: "12px",
                fontSize: "14px",
                color: "#ddd",
              }}
            >
              Update the contact information below
            </p>

            {["name", "phone", "email", "address", "category"].map((field) => (
              <div
                key={field}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1px",
                  marginBottom: "12px",
                }}
              >
                <label
                  htmlFor={field}
                  style={{
                    color: "#c7d2fe",
                    fontWeight: "600",
                    fontSize: "14px",
                    textTransform: "capitalize",
                  }}
                >
                  {field}
                </label>
                {contacts.length === 0 && (
                  <div
                    style={{
                      gridColumn: "1 / -1",
                      textAlign: "center",
                      padding: "20px",
                      color: "#ccc",
                    }}
                  >
                    No data found
                  </div>
                )}


                <input
                  id={field}
                  value={(editingContact as any)[field]}
                  onChange={(e) =>
                    setEditingContact({
                      ...editingContact,
                      [field]: e.target.value,
                    })
                  }
                  placeholder={field}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "none",
                    background: "rgba(255,255,255,0.15)",
                    color: "white",
                    fontSize: "16px",
                    outline: "none",
                  }}
                />
              </div>
            ))}

            <button
              onClick={saveEdit}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "9999px",
                background: "linear-gradient(90deg,#7c3aed,#2563eb)",
                border: "none",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Update Contact
            </button>
          </div>
        </div>
      )}
    </>
  );
}

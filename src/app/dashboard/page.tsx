"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Contacts from "./contacts/page";
import BarChart from "./barchart/page";
import ContactList from "./contactList/page";

/* ---------------- TYPES ---------------- */

export interface Contact {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  category?: string;
}

/* ---------------- PAGE ---------------- */

export default function DashboardPage() {
  const router = useRouter();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");
  const [showAddContact, setShowAddContact] = useState(false);

  /* ---------- FETCH CONTACTS ---------- */
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async (query = "") => {
    const token = localStorage.getItem("token");

    const res = await fetch(`/api/contacts?search=${query}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setContacts(data);
  };

  /* ---------- LOGOUT ---------- */
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  /* ---------- ADD ---------- */
  const addContact = async (newContact: Omit<Contact, "_id">) => {
    const token = localStorage.getItem("token");

    await fetch("/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newContact),
    });

    fetchContacts(search);
    setShowAddContact(false);
  };

  /* ---------- DELETE ---------- */
  const handleDelete = async (_id: string) => {
    if (!confirm("Are you sure you want to delete this contact?")) return;

    const token = localStorage.getItem("token");

     const deletecontact=await fetch(`/api/contacts/${_id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(deletecontact);
    fetchContacts(search);
  };

  /* ---------- EDIT ---------- */
  const handleEdit = async (updatedContact: Contact) => {
    const token = localStorage.getItem("token");

   const editcontact=await fetch(`/api/contacts/${updatedContact._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedContact),
    });
     console.log(editcontact.json());

    fetchContacts(search);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#2b1f44,#0a1320,#121a2e,#2f2443,#211a34)",
        color: "white",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0 }}>Phone Book Dashboard</h1>
          <p>Manage your contacts efficiently</p>
        </div>

        <button onClick={handleLogout} style={{ color: "red" }}>
          Logout
        </button>
      </div>

      <Contacts />
      <BarChart />

      {/* SEARCH + ADD */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          background: "rgba(255,255,255,0.1)",
          padding: "10px",
          borderRadius: "10px",
        }}
      >
        <input
          placeholder="Search name / phone / email"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            fetchContacts(e.target.value);
          }}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "rgba(255,255,255,0.15)",
            color: "white",
          }}
        />

        <button
          onClick={() => setShowAddContact(true)}
          style={{
            background: "#7c3aed",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            fontWeight: 600,
          }}
        >
          + Add Contact
        </button>
      </div>

      {/* CONTACT LIST */}
      <ContactList
        contacts={contacts}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />


      {/* ADD MODAL */}
      {showAddContact && (
        <AddNewContact
          onAdd={addContact}
          onCancel={() => setShowAddContact(false)}
        />
      )}
    </div>
  );
}

/* ---------------- ADD MODAL ---------------- */

function AddNewContact({
  onAdd,
  onCancel,
}: {
  onAdd: (contact: Omit<Contact, "_id">) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Omit<Contact, "_id">>({
    name: "",
    phone: "",
    email: "",
    address: "",
    category: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 380,
          background: "rgba(255,255,255,0.15)",
          padding: 24,
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <button type="button" onClick={onCancel} style={{ alignSelf: "flex-end" }}>
          ✕
        </button>

        <h2>Add New Contact</h2>
        <p>Fill in the contact information below</p>

        {(["name", "phone", "email", "address", "category"] as const).map(
          (field) => (
            <input
              key={field}
              placeholder={field.toUpperCase()}
              value={formData[field] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [field]: e.target.value })
              }
              required={field === "name" || field === "phone"}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "rgba(255,255,255,0.15)",
                color: "white",
              }}
            />
          )
        )}

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "999px",
            background: "linear-gradient(90deg,#7c3aed,#2563eb)",
            color: "white",
            border: "none",
            fontWeight: 600,
          }}
        >
          Add Contact
        </button>
      </form>
    </div>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Tous les champs sont obligatoires.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: any) => u.email === form.email && u.password === btoa(form.password));
    if (!user) {
      setError("Email ou mot de passe incorrect.");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ name: user.name, email: user.email }));
    router.push("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "3em auto" }}>
      <h1 style={{ fontSize: "2em", marginBottom: 24 }}>Connexion</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={form.email} onChange={handleChange} />
        <label htmlFor="password">Mot de passe</label>
        <input type="password" id="password" name="password" value={form.password} onChange={handleChange} />
        {error && <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>}
        <button className="btn" type="submit" style={{ width: "100%" }}>
          Se connecter
        </button>
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <a href="/register">Créer un compte</a>
        </div>
      </form>
    </div>
  );
} 
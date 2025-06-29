"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Tous les champs sont obligatoires.");
      return;
    }
    if (form.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    // Vérifier si l'email existe déjà
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: any) => u.email === form.email)) {
      setError("Cet email est déjà utilisé.");
      return;
    }
    // Ajouter l'utilisateur
    users.push({
      name: form.name,
      email: form.email,
      password: btoa(form.password), // simple encodage (pour démo)
    });
    localStorage.setItem("users", JSON.stringify(users));
    // Connecter l'utilisateur
    localStorage.setItem("currentUser", JSON.stringify({ name: form.name, email: form.email }));
    router.push("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "3em auto" }}>
      <h1 style={{ fontSize: "2em", marginBottom: 24 }}>Créer un compte</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nom</label>
        <input type="text" id="name" name="name" value={form.name} onChange={handleChange} />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={form.email} onChange={handleChange} />
        <label htmlFor="password">Mot de passe</label>
        <input type="password" id="password" name="password" value={form.password} onChange={handleChange} />
        <label htmlFor="confirm">Confirmer le mot de passe</label>
        <input type="password" id="confirm" name="confirm" value={form.confirm} onChange={handleChange} />
        {error && <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>}
        <button className="btn" type="submit" style={{ width: "100%" }}>
          S'inscrire
        </button>
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <a href="/login">Déjà un compte ? Se connecter</a>
        </div>
      </form>
    </div>
  );
} 
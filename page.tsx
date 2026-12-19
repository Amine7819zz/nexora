"use client";

import { useState } from "react";
import { Bot } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMsg("");
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { company }, emailRedirectTo: `${location.origin}/dashboard` }
    });
    setLoading(false);
    if (error) return setMsg(error.message);
    if (data.session) location.href = "/dashboard";
    else setMsg("Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080B14] px-6 text-white">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101625] p-8">
        <a href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600"><Bot size={22} /></div>
          <span className="text-xl font-bold">NEXORA<span className="text-violet-400"> AI</span></span>
        </a>
        <h1 className="text-2xl font-bold">Créer mon espace entreprise</h1>
        <p className="mt-2 text-sm text-gray-400">Votre assistant téléphonique prêt en 10 minutes.</p>

        <div className="mt-8 space-y-4">
          <input required placeholder="Nom de l'entreprise" value={company} onChange={e => setCompany(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080B14] p-4 outline-none focus:border-violet-500" />
          <input required type="email" placeholder="E-mail professionnel" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080B14] p-4 outline-none focus:border-violet-500" />
          <input required type="password" minLength={8} placeholder="Mot de passe (8 caractères min.)" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080B14] p-4 outline-none focus:border-violet-500" />
        </div>

        <button disabled={loading} className="mt-6 w-full rounded-xl bg-violet-600 py-4 font-semibold hover:bg-violet-500 disabled:opacity-60">
          {loading ? "Création…" : "Créer mon compte"}
        </button>
        {msg && <p className="mt-4 text-sm text-violet-300">{msg}</p>}
        <p className="mt-6 text-center text-sm text-gray-400">
          Déjà inscrit ? <a href="/login" className="text-violet-400">Se connecter</a>
        </p>
        <p className="mt-4 text-center text-xs text-gray-600">
          En créant un compte, vous acceptez nos <a href="/legal#cgv" className="underline">CGV</a> et notre <a href="/legal#confidentialite" className="underline">politique de confidentialité</a>.
        </p>
      </form>
    </main>
  );
}

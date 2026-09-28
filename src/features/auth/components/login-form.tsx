"use client";

import { LockKeyhole } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/shared/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setLoading(true); setError(""); const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) });
    const body = await response.json();
    if (!response.ok) { setError(body.error ?? "Login failed."); setLoading(false); return; }
    const next = searchParams.get("next"); router.replace(next?.startsWith("/") ? next : body.user.role === "CUSTOMER" ? "/account" : "/admin"); router.refresh();
  };
  return <form onSubmit={submit} className="mt-8 space-y-4"><label className="block text-xs font-bold">Email<input required name="email" type="email" autoComplete="email" className="mt-2 min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm" /></label><label className="block text-xs font-bold">Password<input required name="password" type="password" minLength={8} maxLength={128} autoComplete="current-password" className="mt-2 min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm" /></label>{error ? <p className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-bold text-red-800" role="alert">{error}</p> : null}<Button type="submit" size="lg" disabled={loading} className="w-full"><LockKeyhole className="size-4" /> {loading ? "Signing in…" : "Sign in securely"}</Button></form>;
}

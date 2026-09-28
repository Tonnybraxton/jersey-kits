import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";
export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };
export default function LoginPage() { return <div className="container-shell flex min-h-[38rem] items-center justify-center py-14"><div className="w-full max-w-md rounded-3xl bg-paper p-7 sm:p-10"><p className="mb-3 text-xs font-black text-muted">YOUR FOOTBALL ID</p><h1 className="font-display text-balance text-4xl">Welcome back</h1><p className="mt-3 text-pretty text-sm leading-6 text-muted">Track orders, save sizes and build a football profile around your clubs and players.</p><Suspense><LoginForm /></Suspense><p className="mt-5 text-pretty text-xs leading-5 text-muted">Administrator accounts are created only by the secure database seed process documented in the README.</p></div></div>; }

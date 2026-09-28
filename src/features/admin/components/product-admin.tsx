"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/shared/components/ui/button";

const inputClass = "mt-2 min-h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm";

export function ProductAdminForm({ databaseConfigured }: { databaseConfigured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(""); setSaving(true); const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/products", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) });
    const result = await response.json();
    if (!response.ok) { setError(result.error ?? "Product could not be created."); setSaving(false); return; }
    event.currentTarget.reset(); setSaving(false); router.refresh();
  };
  return <form onSubmit={submit} className="rounded-2xl bg-paper p-6"><div className="mb-5"><h2 className="text-lg font-bold">Create product</h2><p className="mt-1 text-xs text-muted">New products start without licensing claims and with Tier C inventory.</p></div><div className="grid gap-4 sm:grid-cols-2"><AdminField label="Name"><input required name="name" className={inputClass} /></AdminField><AdminField label="Slug"><input required name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" className={inputClass} /></AdminField><AdminField label="SKU root"><input required name="skuRoot" pattern="[A-Z0-9-]+" className={inputClass} /></AdminField><AdminField label="Product type"><input required name="productType" defaultValue="Jersey" className={inputClass} /></AdminField><AdminField label="Base price"><input required name="basePrice" type="number" min="0" step="1" className={inputClass} /></AdminField><AdminField label="Currency"><select name="currency" defaultValue="KES" className={inputClass}><option>KES</option><option>USD</option><option>GBP</option><option>EUR</option></select></AdminField><AdminField label="Short description" className="sm:col-span-2"><input name="shortDescription" maxLength={240} className={inputClass} /></AdminField><AdminField label="Description" className="sm:col-span-2"><textarea required name="description" rows={5} className={`${inputClass} py-3`} /></AdminField><AdminField label="Status"><select name="status" defaultValue="DRAFT" className={inputClass}><option value="DRAFT">Draft</option><option value="ACTIVE">Active</option></select></AdminField></div>{error ? <p className="mt-4 rounded-xl bg-red-50 p-3 text-xs font-bold text-red-800" role="alert">{error}</p> : null}<Button type="submit" disabled={!databaseConfigured || saving} className="mt-5"><Plus className="size-4" /> {saving ? "Creating…" : "Create product"}</Button>{!databaseConfigured ? <p className="mt-3 text-xs text-muted">Configure PostgreSQL to enable writes. The storefront preview remains available.</p> : null}</form>;
}

function AdminField({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) { return <label className={`text-xs font-bold ${className}`}>{label}{children}</label>; }

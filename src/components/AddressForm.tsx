"use client";

import { useState } from "react";

export default function AddressForm({ initialAddress }: { initialAddress: string }) {
  const [address, setAddress] = useState(initialAddress);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="card space-y-3 p-6">
      <h3 className="font-bold">ویرایش آدرس</h3>
      <textarea
        rows={3}
        className="input"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="آدرس کامل خود را وارد کنید"
      />
      <button disabled={saving} className="btn-outline disabled:opacity-50">
        {saving ? "در حال ذخیره..." : saved ? "✓ ذخیره شد" : "ذخیره آدرس"}
      </button>
    </form>
  );
}

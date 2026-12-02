'use client'

import { invoiceApi } from '@/lib/invoiceApiCall';
import { useState } from 'react';

export default function SignUpButton() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setResult(null);

    const { data } = await invoiceApi.signUp({
      name: "John Doe",
      email: "abc@example.com",
      password: "password123",
    });

    setLoading(false);

    if (data?.success) {
      setResult("✅ Signup successful!");
    } else {
      setResult(`❌ ${data?.message}`);
    }
  }

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      <button
        onClick={handleClick}
        disabled={loading}
        className="rounded bg-green-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Signing up..." : "Sign Up (static)"}
      </button>

      {result && <p className="text-sm">{result}</p>}
    </div>
  );
}
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "@/app/actions/auth";

const input = "w-full rounded border border-gray-300 p-2";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="text-3xl font-bold text-blue-900">Log in</h1>
      <form action={action} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" required className={input} />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input name="password" type="password" required className={input} />
        </div>
        {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded bg-blue-900 p-2 font-medium text-white disabled:opacity-50"
        >
          {pending ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        New here?{" "}
        <Link href="/signup" className="text-blue-900 underline">Create an account</Link>
      </p>
    </main>
  );
}

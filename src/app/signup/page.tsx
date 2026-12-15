"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signup } from "@/app/actions/auth";

const input = "w-full rounded border border-gray-300 p-2";

export default function SignupPage() {
  const [state, action, pending] = useActionState(signup, undefined);
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="text-3xl font-bold text-blue-900">Create your account</h1>
      <form action={action} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium">I am joining as</label>
          <select name="role" className={input} defaultValue="FAMILY">
            <option value="FAMILY">A family member abroad</option>
            <option value="CAREGIVER">
              A caregiver, nurse, doctor or care provider
            </option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Full name</label>
          <input name="name" required className={input} />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" required className={input} />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone (with country code)</label>
          <input name="phone" className={input} />
        </div>
        <div>
          <label className="block text-sm font-medium">Country you live in</label>
          <input name="country" className={input} />
        </div>
        <div>
          <label className="block text-sm font-medium">Password (10+ characters)</label>
          <input name="password" type="password" required minLength={10} className={input} />
        </div>
        {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded bg-blue-900 p-2 font-medium text-white disabled:opacity-50"
        >
          {pending ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Already registered?{" "}
        <Link href="/login" className="text-blue-900 underline">Log in</Link>
      </p>
    </main>
  );
}

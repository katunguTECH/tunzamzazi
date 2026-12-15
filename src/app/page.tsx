import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold text-blue-900">Tunza Mzazi</h1>
      <p className="mt-2 text-green-700 text-lg">Caring Beyond Distance</p>
      <p className="mt-6 max-w-xl text-gray-600">
        Know how Mum or Dad is doing today, not next week. Nurse-led care
        coordination for Kenyan families abroad.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/signup" className="rounded bg-blue-900 px-5 py-2 text-white">
          Get started
        </Link>
        <Link href="/login" className="rounded border border-blue-900 px-5 py-2 text-blue-900">
          Log in
        </Link>
      </div>
    </main>
  );
}

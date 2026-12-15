import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { logout } from "@/app/actions/auth";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) redirect("/login");

  const message =
    user.role === "FAMILY"
      ? "Soon you will add your parents here and connect with caregivers."
      : user.role === "CAREGIVER"
      ? "Soon you will set up your provider profile here."
      : "Admin area: verification and oversight tools coming soon.";

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold text-blue-900">Welcome, {user.name}</h1>
      <p className="mt-1 text-green-700">Signed in as {user.role.toLowerCase()}</p>
      <p className="mt-6 text-gray-700">{message}</p>
      <form action={logout} className="mt-8">
        <button className="rounded border border-gray-400 px-4 py-2">Log out</button>
      </form>
    </main>
  );
}

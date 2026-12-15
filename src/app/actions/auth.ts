"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type FormState = { error?: string } | undefined;

export async function signup(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim() || null;
  const country = String(formData.get("country") || "").trim() || null;
  const password = String(formData.get("password") || "");
  const role = formData.get("role") === "CAREGIVER" ? "CAREGIVER" : "FAMILY";

  if (!name || !email.includes("@")) {
    return { error: "Please enter your name and a valid email." };
  }
  if (password.length < 10) {
    return { error: "Password must be at least 10 characters." };
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      country,
      role,
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  await createSession({ userId: user.id, role: user.role });
  redirect("/dashboard");
}

export async function login(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  const user = await prisma.user.findUnique({ where: { email } });
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !ok) {
    return { error: "Incorrect email or password." };
  }
  await createSession({ userId: user.id, role: user.role });
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

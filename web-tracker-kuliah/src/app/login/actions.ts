"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type AuthState = { error?: string; message?: string };

function translateError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Email atau password salah.";
  if (m.includes("already registered")) return "Email ini sudah terdaftar. Coba masuk.";
  if (m.includes("email not confirmed")) return "Email belum dikonfirmasi. Cek kotak masukmu.";
  if (m.includes("rate limit")) return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  if (m.includes("fetch failed")) return "Tidak bisa terhubung ke server. Cek koneksi internetmu.";
  return "Terjadi kesalahan. Coba lagi.";
}

function readCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Email dan password wajib diisi." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Format email tidak valid." };
  if (password.length < 6) return { error: "Password minimal 6 karakter." };

  return { email, password };
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const creds = readCredentials(formData);
  if ("error" in creds) return { error: creds.error };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(creds);
  if (error) return { error: translateError(error.message) };

  redirect("/");
}

export async function signup(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const creds = readCredentials(formData);
  if ("error" in creds) return { error: creds.error };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(creds);
  if (error) return { error: translateError(error.message) };

  // Jika konfirmasi email aktif, belum ada sesi sampai email dikonfirmasi
  if (!data.session) {
    return { message: "Pendaftaran berhasil. Cek emailmu untuk konfirmasi, lalu masuk." };
  }

  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
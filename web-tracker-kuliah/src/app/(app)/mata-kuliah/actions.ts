"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createMataKuliah,
  deleteMataKuliah,
  updateMataKuliah,
} from "@/lib/data/mata-kuliah";
import { parseMataKuliahForm, readFormValues } from "@/lib/validation/mata-kuliah";
import type { FormState } from "@/types/mata-kuliah";

export async function createMataKuliahAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = parseMataKuliahForm(formData);
  if (!parsed.ok) return { error: parsed.error, values: readFormValues(formData) };

  const { error } = await createMataKuliah(parsed.value);
  if (error) return { error, values: readFormValues(formData) };

  revalidatePath("/mata-kuliah");
  redirect("/mata-kuliah");
}

export async function updateMataKuliahAction(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = parseMataKuliahForm(formData);
  if (!parsed.ok) return { error: parsed.error, values: readFormValues(formData) };

  const { error } = await updateMataKuliah(id, parsed.value);
  if (error) return { error, values: readFormValues(formData) };

  revalidatePath("/mata-kuliah");
  redirect("/mata-kuliah");
}

export async function deleteMataKuliahAction(
  id: string,
  _prev: FormState
): Promise<FormState> {
  void _prev;
  const { error } = await deleteMataKuliah(id);
  if (error) return { error };

  revalidatePath("/mata-kuliah");
  return {};
}
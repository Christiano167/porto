"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createTugas,
  deleteTugas,
  updateStatusTugas,
  updateTugas,
} from "@/lib/data/tugas";
import {
  isValidStatusTugas,
  parseTugasForm,
  readTugasFormValues,
} from "@/lib/validation/tugas";
import type { FormState } from "@/types/tugas";

export async function createTugasAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  void _prev;
  const parsed = parseTugasForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error, values: readTugasFormValues(formData) };
  }

  const { error } = await createTugas(parsed.value);
  if (error) return { error, values: readTugasFormValues(formData) };

  revalidatePath("/tugas");
  redirect("/tugas");
}

export async function updateTugasAction(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  void _prev;
  const parsed = parseTugasForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error, values: readTugasFormValues(formData) };
  }

  const { error } = await updateTugas(id, parsed.value);
  if (error) return { error, values: readTugasFormValues(formData) };

  revalidatePath("/tugas");
  redirect("/tugas");
}

export async function updateStatusTugasAction(
  id: string,
  status: string
): Promise<{ error?: string }> {
  if (!isValidStatusTugas(status)) {
    return { error: "Status tugas tidak valid." };
  }

  const { error } = await updateStatusTugas(id, status);
  if (error) return { error };

  revalidatePath("/tugas");
  return {};
}

export async function deleteTugasAction(
  id: string,
  _prev: FormState
): Promise<FormState> {
  void _prev;
  const { error } = await deleteTugas(id);
  if (error) return { error };

  revalidatePath("/tugas");
  return {};
}

import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/login/actions";

export async function UserMenu() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email =
    typeof data?.claims?.email === "string" ? data.claims.email : "Pengguna";

  return (
    <div className="space-y-2">
      <p className="truncate text-xs text-gray-500" title={email}>
        {email}
      </p>
      <form action={logout}>
        <button
          type="submit"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}
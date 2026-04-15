import { supabase } from "@/lib/supabase";

export async function getCurrentProfile() {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  return {
    ...profile,
    email: user.email,
    full_name:
      profile?.full_name ||
      user.user_metadata?.full_name ||
      "",
  };
}

export async function updateProfile(
  id: string,
  payload: any
) {
  const { error } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", id);

  if (error) throw error;
}

export async function sendPasswordReset(
  email: string
) {
  const { error } =
    await supabase.auth.resetPasswordForEmail(email);

  if (error) throw error;
}
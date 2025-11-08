import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data?.user) throw new Error(error?.message || "Login gagal");

      const user = data.user;
      return user;
    },
  });
};
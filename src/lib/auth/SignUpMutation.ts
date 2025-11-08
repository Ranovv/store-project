import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";

export const useSignupMutation = () => {
    return useMutation({
    mutationFn: async ({ email, password, fullName }: { email: string; password: string; fullName: string }) => {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
      if (error) throw new Error(error.message);

      return data;
    },
  });
};

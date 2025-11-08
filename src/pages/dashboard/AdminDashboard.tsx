
import { useLogoutMutation } from "@/lib/auth/logOutMutation";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const logoutMutation = useLogoutMutation();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Berhasil logout.");
        navigate("/signin");
      },
      onError: (err) => {
        toast.error("Gagal logout: " + err.message);
      },
    });
  };

  return (
    <div>
      <h1>AdminDashboard</h1>
      <button onClick={handleLogout} disabled={logoutMutation.isPending}>
        {logoutMutation.isPending ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}
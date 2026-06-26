import { useRouter } from "next/navigation";

export default function Navbar() {
const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem("token");
  router.push("/auth/login");
};

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

      <h1 className="text-xl font-semibold">
        LeadFlow CRM
      </h1>

      <div className="flex items-center gap-4">

        <span className="text-gray-600">
          Welcome, Emily
        </span>

        <button className="bg-black text-white px-4 py-2 rounded-lg" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </header>
  );
}
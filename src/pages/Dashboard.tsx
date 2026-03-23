import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const members = [
  "Lokeswari CSE QIS",
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-400">Team Dashboard</h1>
        
        <p className="text-slate-400 text-sm mb-6 text-center">
          Logged in: <span className="text-slate-200">{user?.email}</span>
        </p>

        <div className="space-y-4 mb-8">
          {members.map((name, index) => (
            <div key={index} className="flex items-center p-4 bg-slate-700/50 rounded-xl border border-slate-600">
              <span className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold mr-4">
                {index + 1}
              </span>
              <span className="text-lg font-medium">{name}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-red-500/20"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

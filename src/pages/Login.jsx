import { useState } from "react";
import { Lock } from "lucide-react";

export default function Login({ onLogin }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "enter@123") {
      localStorage.setItem("auth", password);
      onLogin();
    } else {
      alert("Wrong password !! try again");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-black transition-colors duration-300">
      <div className="glass p-8 rounded-[2rem] w-[26rem] flex flex-col items-center border border-white/10 shadow-[0_0_50px_rgba(212,175,55,0.1)]">
        <div className="bg-primary/20 p-5 rounded-full mb-8 border border-primary/30">
          <Lock className="text-primary w-10 h-10" />
        </div>

        <h2 className="text-4xl font-bold mb-3 text-center text-white tracking-tight">
          Welcome Back
        </h2>
        <p className="text-gray-400 mb-10 text-center text-sm px-6 font-light leading-relaxed">
          Unlocking the elegance of <span className="text-primary font-medium italic">Jewellery X</span>. Please enter your access code.
        </p>

        <div className="w-full relative group mb-8">
          <input
            type="password"
            placeholder="Access Code"
            className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-2xl text-white placeholder:text-gray-500 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-center text-lg tracking-[0.2em]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <button
          onClick={handleLogin}
          className="btn-primary w-full py-4 rounded-2xl text-lg font-bold shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.5)] transition-all"
        >
          Enter Store
        </button>

        <p className="mt-8 text-xs text-gray-600 uppercase tracking-[0.3em]">
          Secured Access Only
        </p>
      </div>
    </div>
  );
}
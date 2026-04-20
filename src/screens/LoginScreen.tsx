import { LineChart, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";

export function LoginScreen() {
  const { login } = useAuth();
  const [draft, setDraft] = useState("");

  function handleSignIn(e: FormEvent) {
    e.preventDefault();
    login(draft);
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-[#E1DCDE] px-8 py-12 overflow-y-auto font-['Inter']">
      <div className="w-full max-w-[311px] flex flex-col items-center my-auto">
        
        {/* LOGO */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#5474A9] shadow-lg shadow-black/10">
          <LineChart className="h-[30px] w-[30px] text-white" strokeWidth={2.5} />
        </div>
        
        {/* Header */}
        <h1 className="mt-5 text-[30px] font-bold leading-[36px] text-[#0E0E10]">I-Finance</h1>
        <p className="text-sm font-normal text-[#977358]">Smart Credit Solutions</p>

        {/* Welcome */}
        <h2 className="mt-10 text-[36px] font-semibold leading-[32px] text-[#0E0E10]">Welcome</h2>

        {/* Form */}
        <form onSubmit={handleSignIn} className="mt-[73px] w-full">
          
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-[#0E0E10]">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Enter your email address"
                className="h-[58px] w-full rounded-xl bg-white pl-4 pr-11 text-base font-normal text-[#0E0E10] outline outline-1 outline-[#E5E7EB] transition-all focus:outline-2 focus:outline-blue-500"
                autoComplete="email"
                required
              />
              <Mail className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" strokeWidth={2} />
            </div>

            <button
              type="submit"
              className="mt-[38px] h-14 w-full rounded-xl bg-[#5474A9] text-base font-semibold text-white shadow-lg shadow-black/10 transition-all active:scale-[0.98] hover:bg-[#475569]"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
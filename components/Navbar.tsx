"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const Navbar = () => {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    setEmail(null);
  }

  return (
    <header className="bg-violet-400 border-b border-slate-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-slate-900">
          Eyelash Extensions
        </Link>

        <nav className="flex items-center gap-4">
          {email ? (
            <>
              <span className="text-sm text-slate-900">{email}</span>
              <button
                onClick={handleLogout}
                className="rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-violet-100"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="font-semibold text-slate-900">
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-violet-100"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

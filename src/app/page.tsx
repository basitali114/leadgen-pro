import { SignInButton, SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-slate-950 text-slate-50">

      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="z-10 max-w-3xl flex flex-col items-center gap-6">
        <div className="px-4 py-1.5 rounded-full border border-slate-700/50 bg-slate-800/40 text-sm text-slate-300 font-medium tracking-wide">
          ✨ The Ultimate Lead Generation Tool
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Find Local Businesses <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
            Without Websites
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
          Instantly pull high-quality leads directly from Google Maps.
          Find electricians, plumbers, and dentists in any city who desperately need your web development services.
        </p>

        <div className="flex items-center gap-4 mt-8">
          <SignedOut>
            <SignUpButton forceRedirectUrl="/dashboard">
              <button className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                Get Started for Free
              </button>
            </SignUpButton>
            <SignInButton forceRedirectUrl="/dashboard">
              <button className="px-8 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold transition-all">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard" className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
              Go to Dashboard &rarr;
            </Link>
          </SignedIn>
        </div>
      </div>
    </main>
  );
}

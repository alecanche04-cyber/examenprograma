import Link from "next/link";
import { Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { LoginButtons } from "@/components/auth/LoginButtons";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 antialiased text-[#19322F] dark:text-gray-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D9ECC8]/30 rounded-full blur-3xl dark:bg-[#006655]/10"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#006655]/10 rounded-full blur-3xl"></div>
      </div>

      <main className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#006655] rounded-xl mb-6 shadow-lg text-white">
            <Building2 className="size-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#19322F] dark:text-white mb-2">Welcome to LuxeEstate</h1>
          <p className="text-sm sm:text-base text-[#19322F]/60 dark:text-gray-400">Unlock exclusive properties worldwide.</p>
        </div>

        <Card className="bg-white dark:bg-[#152e2a] rounded-2xl shadow-xl p-0 border-white/50 dark:border-[#006655]/20 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-8 sm:p-10 space-y-4">
            <LoginButtons />

            <p className="mt-8 text-center text-sm text-[#19322F]/70 dark:text-gray-400">
              Don't have an account?{" "}
              <Link className="font-semibold text-[#006655] hover:text-[#004d40] transition-colors" href="#">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <nav className="flex justify-center gap-6 text-xs text-[#19322F]/50 dark:text-gray-500">
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Privacy Policy
            </Link>
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Terms of Service
            </Link>
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Help Center
            </Link>
          </nav>
        </div>
      </main>
    </div>
  );
}

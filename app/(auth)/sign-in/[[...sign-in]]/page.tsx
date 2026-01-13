import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-emerald-800 to-black">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
        
        {/* Branding */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">🌳 TreeBio</h1>
          <p className="text-gray-300 text-sm mt-1">
            Welcome back, sign in to continue
          </p>
        </div>

        {/* Clerk SignIn */}
        <SignIn
          appearance={{
            elements: {
              card: "bg-transparent shadow-none",
              headerTitle: "text-white",
              headerSubtitle: "text-gray-300",
              formFieldLabel: "text-gray-200",
              formFieldInput:
                "bg-white/20 border border-white/30 text-white placeholder-gray-300",
              footerActionText: "text-gray-300",
              footerActionLink: "text-green-400 hover:text-green-300",
              formButtonPrimary:
                "bg-green-500 hover:bg-green-600 text-white font-semibold",
            },
          }}
        />
      </div>
    </div>
  );
}

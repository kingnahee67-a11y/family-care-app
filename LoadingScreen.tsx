interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = "กำลังโหลด..." }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Loading Animation */}
        <div className="w-20 h-20 mx-auto mb-8 relative">
          <div className="w-20 h-20 border-4 border-[#e0e0e0] border-t-[#4a90e2] rounded-full animate-spin"></div>
          <div className="absolute top-6 left-6 w-8 h-8 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-5 h-5 text-white">
              <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
              <circle cx="32" cy="28" r="2" fill="white"/>
            </svg>
          </div>
        </div>

        {/* Loading Text */}
        <h2 className="text-2xl font-semibold text-[#333] mb-4">Family Care</h2>
        <p className="text-lg text-[#666] mb-8">{message}</p>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-[#4a90e2] rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-[#4a90e2] rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-2 bg-[#4a90e2] rounded-full animate-pulse delay-200"></div>
        </div>
      </div>
    </div>
  );
}
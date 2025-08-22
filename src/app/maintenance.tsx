import Image from 'next/image'

export function Maintenance() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background to-secondary/20 px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex gap-2 items-center text-2xl font-bold">
            <Image src="/logo_black.svg" alt="Athlete Path Logo" width={160} height={40} />
          </div>
        </div>

        <div className="space-y-10">
          <div className="text-6xl animate-bounce">🚀</div>
          <h1>Athlete Path trece la următorul nivel!</h1>
          <h3>Lucrăm intens la lansarea unei noi etape a platformei! Te vom ține la curent când facem lansarea.</h3>
        </div>

        <div className="pt-4 space-y-3">
          <p>Urmărește-ne pentru actualizări:</p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.instagram.com/athletepath.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primaryOrange underline hover:text-primary/80 transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

import { assertAuthenticated } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function AthleteDashboardPage() {
  const user = await assertAuthenticated()
  
  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard Sportiv</h1>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold mb-2">Bine ai venit!</h2>
        <p className="text-sm">
          Contul tău a fost creat cu succes. Pentru a-ți activa profilul complet, te rugăm să:
        </p>
        <ol className="list-decimal list-inside mt-3 space-y-2 text-sm">
          <li>Verifică-ți email-ul și confirmă adresa</li>
          <li>Descarcă și completează formularele de consimțământ din email</li>
          <li>Trimite formularele semnate la contact@athletepath.pro</li>
          <li>Completează-ți profilul cu informații suplimentare</li>
        </ol>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Profilul Meu</h3>
          <p className="text-sm text-muted-foreground mb-4">Administrează informațiile personale</p>
          <div className="text-xs bg-red-100 text-red-800 rounded px-2 py-1 inline-block">Incomplet</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Media</h3>
          <p className="text-sm text-muted-foreground mb-4">Încarcă fotografii și video</p>
          <div className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-1 inline-block">0 fișiere</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Povestea Mea</h3>
          <p className="text-sm text-muted-foreground mb-4">Spune-ți povestea sportivă</p>
          <div className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-1 inline-block">0% completat</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Realizările Mele</h3>
          <p className="text-sm text-muted-foreground mb-4">Afișează-ți performanțele</p>
          <div className="text-xs bg-green-100 text-green-800 rounded px-2 py-1 inline-block">Adăugate la înregistrare</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Campaniile Mele</h3>
          <p className="text-sm text-muted-foreground mb-4">Creează campanii de strângere de fonduri</p>
          <div className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-1 inline-block">0 active</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold mb-2">Susținătorii Mei</h3>
          <p className="text-sm text-muted-foreground mb-4">Vezi cine te susține</p>
          <div className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-1 inline-block">0 susținători</div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm">
          <strong>Notă:</strong> Profilul tău va fi vizibil public doar după ce va fi aprobat de echipa noastră. 
          Acest proces durează de obicei 1-2 zile lucrătoare după primirea documentelor de consimțământ.
        </p>
      </div>
    </div>
  )
}
import React from 'react'

export const Benefits = () => {
  return (
    <section className="mb-16">
      <div className=" rounded-2xl  p-8 m:p-12">
        <h2 className="mb-8 text-center">De ce să alegi bateria noastră de evaluare?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="font-semibold mb-2">Comprehensivă</h3>
            <p className="">Evaluare completă a factorilor mentali, fizici și de performanță.</p>
          </div>
          <div className="text-center">
            <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔬</span>
            </div>
            <h3 className="font-semibold mb-2">Științifică</h3>
            <p className="">Instrumente validate cu fiabilitate și acuratețe dovedite.</p>
          </div>
          <div className="text-center">
            <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="font-semibold mb-2">Condusă de experți</h3>
            <p className="">Realizată de profesioniști calificați în psihologie sportivă.</p>
          </div>
          <div className="text-center">
            <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-semibold mb-2">Acționabilă</h3>
            <p className="">Perspective clare și recomandări pentru îmbunătățire.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

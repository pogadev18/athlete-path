import { Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    author: 'Raul Reci',
    content: `M-am alăturat acestei mișcări pentru că, fiind și eu sportiv, știu cât de greu poate fi când nu ai suficient
            sprijin sau resurse. Proiectul tău mi se pare super util, iar faptul că vrei să creezi ceva care să ajute
            alți sportivi mă face să vreau să contribui și eu la construirea acestui mediu de susținere. E un proiect
            care îmi vorbește din inimă și cred că poate face o diferență reală pentru mulți tineri talentați.`
  }
]

export const Testimonials = () => {
  return (
    <div className="py-8">
      <div className="m:w-[600px] mx-auto">
        {TESTIMONIALS.map((testimonial, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white to-orange-50 p-6 rounded-xl relative border-2 border-orange-500 shadow-lg transform transition-transform hover:scale-102"
          >
            <div className="absolute -top-4 -left-4 bg-orange-700 rounded-full p-2 shadow-md">
              <Quote size={24} className="text-white" />
            </div>
            <blockquote className="text-gray-800 pt-4 pl-4 italic">
              <p className="mb-4 leading-relaxed">{testimonial.content}</p>
              <footer className="text-right mt-2 border-t border-orange-100 pt-2">
                <span className="text-lg font-bold text-orange-700 inline-block">{testimonial.author}</span>
              </footer>
            </blockquote>
          </div>
        ))}
      </div>
    </div>
  )
}

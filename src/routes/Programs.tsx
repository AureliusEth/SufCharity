export default function Programs() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">Programs</h1>
      <p className="mt-3 section-subtitle">Hands-on training designed to build skills and confidence.</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Business Skills', desc: 'Practical entrepreneurship, bookkeeping, marketing, and digital literacy.' },
          { title: 'Agriculture Development', desc: 'Crop cultivation, farm management, and market preparation.' },
          { title: 'Social & Healthcare Support', desc: 'Community care basics, first aid, and support services.' },
        ].map((p) => (
          <div key={p.title} className="rounded-2xl border p-6 bg-white shadow-sm">
            <div className="h-40 w-full rounded-xl bg-slate-100 mb-4 overflow-hidden">
              <img src={`/images/${p.title === 'Business Skills' ? 'PHOTO-2021-12-29-16-35-42.jpg' : p.title === 'Agriculture Development' ? 'IMG-20210619-WA0036.jpg' : 'IMG-20210619-WA0031.jpg'}`} alt={p.title} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-semibold text-slate-900 text-lg">{p.title}</h3>
            <p className="mt-2 text-slate-600">{p.desc}</p>
            <ul className="mt-3 text-slate-600 list-disc pl-5 space-y-1">
              {p.title === 'Business Skills' && (
                <>
                  <li>Entrepreneurship & planning</li>
                  <li>Marketing & digital literacy</li>
                </>
              )}
              {p.title === 'Agriculture Development' && (
                <>
                  <li>Crop lifecycle & harvest</li>
                  <li>Packaging & routes to market</li>
                </>
              )}
              {p.title === 'Social & Healthcare Support' && (
                <>
                  <li>Community care basics</li>
                  <li>First aid & safeguarding</li>
                </>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}



export default function Impact() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">Impact and Approach</h1>
      <div className="mt-8 grid lg:grid-cols-2 gap-8 items-start">
        <div className="prose max-w-none prose-slate">
          <p>
            Operational model for SUF is a radical hands-on pragmatic approach with demonstrable successes and target attainment. We accommodate targeted numbers of trainees within our facilities and have acquired acreage for agricultural projects fully owned by SUF.
          </p>
          <p>
            Materials required for training and projects are in place, and we are in continuous engagement to hire trainers who provide first-class instruction. Trainees will earn qualifying certificates, and as they gain experience, many will become trainers themselves — compounding our long-term impact.
          </p>
          <p>
            Crime reduction is pertinent in any society. By engaging youth in constructive training and creating employment pathways, we contribute to prevention and safer communities.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {['IMG-20210619-WA0020.jpg','IMG-20210619-WA0022.jpg','IMG-20210619-WA0024.jpg','IMG-20210619-WA0017.jpg'].map((src, i) => (
            <img key={src} src={`/images/${src}`} alt="Impact" className={`rounded-xl object-cover w-full ${i % 2 === 0 ? 'h-56' : 'h-40'}`} />
          ))}
        </div>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {[
          { label: 'Trainees supported', value: '100+' },
          { label: 'Farm acreage', value: 'Owned' },
          { label: 'Programs running', value: '3' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-6 text-center bg-white">
            <div className="text-3xl font-bold text-teal-700">{s.value}</div>
            <div className="mt-2 text-slate-600">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}



export default function Donate() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">Donate</h1>
      <p className="mt-3 section-subtitle">Your support fuels training, tools, and real opportunities for youth.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border p-6">
          <h2 className="font-semibold text-slate-900">Ways to give</h2>
          <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
            <li>One-time or monthly donations</li>
            <li>In-kind: training materials, equipment, farm inputs</li>
            <li>Volunteer time and professional expertise</li>
          </ul>
          <a href="#" className="btn-primary mt-6 inline-block" aria-disabled>
            Donate (coming soon)
          </a>
        </div>
        <div className="rounded-xl border p-6">
          <h2 className="font-semibold text-slate-900">Funding statement</h2>
          <p className="mt-2 text-slate-600">
            SUF has primarily been funded by its founders and trustees. We welcome donations of funds, materials, apparatus and professional input — anything that contributes to our vision and growth.
          </p>
        </div>
      </div>
    </div>
  )
}




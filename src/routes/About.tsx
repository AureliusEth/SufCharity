export default function About() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">About SUF</h1>
      <div className="mt-8 grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-10">
          <section className="prose max-w-none prose-slate">
            <h2>Who we are</h2>
            <p>
              <strong>SUF</strong> develops the <strong>integrity</strong>, <strong>independence</strong> and <strong>self‑esteem</strong> of youths in Edo and beyond. Youths are the building pillars of any community. Supporting their development and inclusion is at the heart of our agenda.
            </p>
            <ul>
              <li>Founded to address a gap in practical youth development</li>
              <li>Committed to transparent updates and continuous improvement</li>
            </ul>
          </section>

          <div className="h-px bg-slate-200" />

          <section className="prose max-w-none prose-slate">
            <h2>What we do</h2>
            <p>We equip youths with life skills that benefit them and their communities.</p>
            <ul>
              <li><strong>Business skills</strong>: entrepreneurship, bookkeeping, marketing, digital literacy</li>
              <li><strong>Agriculture development</strong>: cultivation, farm management, market preparation</li>
              <li><strong>Social & healthcare support</strong>: community care basics, first aid</li>
            </ul>
            <p>Graduates build confidence, self‑reliance and clear routes to employment.</p>
          </section>

          <div className="h-px bg-slate-200" />

          <section className="prose max-w-none prose-slate">
            <h2>Current landscape</h2>
            <p>Few NGOs actively address the emerging youth skills gap. SUF steps into this space with a proven, hands‑on approach and will publish regular progress updates.</p>
          </section>

          <section className="rounded-xl border p-6 bg-white">
            <h3 className="text-lg font-semibold text-slate-900">How we are funded</h3>
            <p className="mt-2 text-slate-700">Primarily by founders and trustees to date. We <strong>welcome donations</strong> of funds, materials, equipment and professional input.</p>
          </section>

          <section className="prose max-w-none prose-slate">
            <h2>Our approach</h2>
            <ul>
              <li>Targeted cohorts within equipped facilities</li>
              <li>Qualified trainers; certificates awarded</li>
              <li>Graduates can progress to assistant trainer roles</li>
            </ul>
          </section>

          <section className="prose max-w-none prose-slate">
            <h2>Vision and objectives</h2>
            <p>We aim to change the dynamics for marginalised youth through accessible skills, opportunity and hope. Demographics and community needs make this urgent.</p>
          </section>

          <section className="prose max-w-none prose-slate">
            <h2>Timings and outputs</h2>
            <p>We provide regular updates on projects and progress. A recent milestone was planting and harvesting corn on our grounds, with youths preparing produce for market.</p>
          </section>

          <section className="prose max-w-none prose-slate">
            <h2>Special focus: youth development</h2>
            <p>Above all, SUF exists to advance youth development — the demand from society and the realities in our communities make this non‑negotiable.</p>
          </section>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {['IMG-20210619-WA0036.jpg','IMG-20210619-WA0037.jpg','PHOTO-2021-12-29-16-31-15.jpg','PHOTO-2022-01-13-10-07-44.jpg'].map((src, i) => (
            <img key={src} src={`/images/${src}`} alt="SUF activity" className={`rounded-xl object-cover w-full ${i % 2 === 0 ? 'h-56' : 'h-40'}`} />
          ))}
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {[
          { title: 'Hands-on model', desc: 'Practical sessions with measurable targets and trainer mentorship.' },
          { title: 'Owned facilities', desc: 'Acreage for agriculture, materials, and equipment to deliver programs.' },
          { title: 'Pathways to trainers', desc: 'Graduates who excel can progress to assistant trainer roles.' },
        ].map((c) => (
          <div key={c.title} className="rounded-xl border p-6 bg-white">
            <h3 className="font-semibold text-slate-900">{c.title}</h3>
            <p className="mt-2 text-slate-600">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}



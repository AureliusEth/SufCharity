import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero with image and overlay card */}
      <section className="relative">
        <img src="/images/PHOTO-2021-12-29-16-35-42.jpg" alt="Youth group" className="w-full h-[420px] object-cover" />
        <div className="container-page">
          <div className="relative -mt-24 max-w-2xl bg-white rounded-2xl shadow p-6 border">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Every young person should have the chance to succeed.</h1>
            <p className="mt-3 text-slate-700">We help youths build the skills and confidence to get a job, start a business or contribute meaningfully in their communities.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/programs" className="btn-primary">Find support</Link>
              <Link to="/donate" className="btn-secondary">How you can help</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="container-page py-12">
        <div className="rounded-2xl bg-teal-500 text-white px-6 py-10 text-center">
          <h2 className="text-2xl font-semibold">Find the right support for you</h2>
          <p className="mt-2 opacity-90">Tell us your goals and we’ll point you to the most relevant opportunities.</p>
          <div className="mt-6">
            <Link to="/programs" className="btn-primary bg-white text-teal-700 hover:bg-teal-50">Try it now</Link>
          </div>
        </div>
      </section>

      {/* Opportunities row */}
      <section className="container-page py-12">
        <h2 className="section-title text-center">Discover opportunities for you</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[{
            title: 'Build your confidence',
            desc: 'Develop life skills and gain perspective by joining our confidence-building courses.',
            img: 'IMG-20210619-WA0037.jpg',
            border: 'border-fuchsia-600'
          }, {
            title: 'Get a job',
            desc: 'Work with employers ready to hire talent and get support to craft a standout CV.',
            img: 'IMG-20210619-WA0032.jpg',
            border: 'border-indigo-600'
          }, {
            title: 'Start your business',
            desc: 'Gain knowledge and mentoring to launch and run a small business.',
            img: 'IMG-20210619-WA0017.jpg',
            border: 'border-teal-600'
          }].map((c) => (
            <div key={c.title} className={`rounded-2xl bg-white shadow-sm border overflow-hidden flex flex-col`}> 
              <div className="h-40 w-full overflow-hidden">
                <img src={`/images/${c.img}`} alt={c.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1">
                <span className="inline-block text-sm font-semibold text-slate-900 bg-slate-100 rounded px-2 py-1">Ages 16–30</span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-slate-600">{c.desc}</p>
              </div>
              <div className={`px-6 pb-5 border-b-4 ${c.border}`}>
                <Link to="/programs" className="text-teal-700 font-medium">Learn more →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial stripe */}
      <section className="py-16 bg-purple-700 text-white">
        <div className="container-page">
          <h2 className="text-center text-2xl font-semibold">Your stories</h2>
          <div className="mt-8 grid lg:grid-cols-[2fr,3fr] gap-6 items-center">
            <img src="/images/IMG-20210619-WA0031.jpg" alt="Participant" className="w-full h-56 object-cover rounded-xl" />
            <blockquote className="bg-white text-slate-900 rounded-xl p-6 shadow">
              <div className="text-3xl text-teal-600">“</div>
              <p className="text-lg">After the programme I enrolled in the course I always wanted — I absolutely love it and can’t wait to go further.</p>
              <footer className="mt-4 text-sm text-slate-600">Read Lottie’s story</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Ways to get involved split with overlay card */}
      <section className="container-page py-16">
        <div className="relative">
          <img src="/images/IMG-20210619-WA0024.jpg" alt="Conversation" className="w-full h-[360px] object-cover rounded-xl" />
          <div className="absolute right-4 bottom-4 max-w-xl bg-white rounded-xl shadow p-6 border">
            <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-slate-100 text-slate-900">Support our work</span>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">Ways to get involved</h3>
            <p className="mt-2 text-slate-700">Join us to provide life‑changing support — from volunteering and mentoring to donations and in‑kind materials.</p>
            <div className="mt-4 flex gap-3">
              <Link to="/donate" className="btn-primary">Support young people</Link>
              <Link to="/contact" className="btn-secondary">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}



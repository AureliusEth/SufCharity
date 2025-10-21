export default function Contact() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">Contact</h1>
      <p className="mt-3 section-subtitle">We appreciate your help, donation and contribution to fulfilling the vision.</p>
      <form className="mt-8 grid gap-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input type="text" className="mt-1 block w-full rounded-md border-slate-300 focus:border-brand focus:ring-brand" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input type="email" className="mt-1 block w-full rounded-md border-slate-300 focus:border-brand focus:ring-brand" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Message</label>
          <textarea className="mt-1 block w-full rounded-md border-slate-300 focus:border-brand focus:ring-brand" rows={5} placeholder="How would you like to help?" />
        </div>
        <button type="button" className="btn-primary w-fit">Send message</button>
      </form>
      <p className="mt-6 text-sm text-slate-500">Register SUF Charity in the UK. (Note: formal registration in progress.)</p>
    </div>
  )
}




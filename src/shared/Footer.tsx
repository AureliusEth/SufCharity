export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="container-page py-10 text-sm text-slate-600 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} SUF Charity. All rights reserved.</p>
        <p>Registered charity (in progress). Based in Edo, Nigeria and UK.</p>
      </div>
    </footer>
  )
}




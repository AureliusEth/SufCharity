import type { ReactNode } from 'react'

export default function Hero({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <section className="bg-gradient-to-br from-brand/10 to-brand/0 border-b">
      <div className="container-page py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-3 text-lg text-slate-700 max-w-3xl">{subtitle}</p>}
        {actions && <div className="mt-6 flex gap-3">{actions}</div>}
      </div>
    </section>
  )}



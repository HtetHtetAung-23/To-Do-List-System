import React from 'react'

export default function Dashboard() {
  return (
   <section className = "space-y-6">
    <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className ="mt-2 text-slate-400">
            Welcome back. Here is your todo overview.
        </p>
    </div>
    <div className = "grid gap-4 md:grid-cols-3">
        <div className = "rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total Tasks</p>
            <h2 className="mt-2 text-3xl font-bold text-white">12</h2>
        </div>
        <div className = "rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Completed Tasks</p>
            <h2 className="mt-2 text-3xl font-bold text-white">7</h2>
        </div>
        <div className = "rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Pending Tasks</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-400">5</h2>
        </div>
    </div>
   </section>
  )
}

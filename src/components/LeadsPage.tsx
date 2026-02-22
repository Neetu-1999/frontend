import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type LeadsPageProps = {
  onNavigate: (view: AuthenticatedView) => void
  onSignOut: () => void
}

const LeadsPage = ({ onNavigate, onSignOut }: LeadsPageProps) => {
  return (
    <SidebarLayout active="leads" onNavigate={onNavigate} onSignOut={onSignOut}>
      <main className="space-y-6 px-4 py-6 lg:px-10 lg:py-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-indigo-700 shadow-sm shadow-indigo-100 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold">Demo Account: 4/5 agents, 5/5 calls remaining</p>
          <button
            type="button"
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            Upgrade Now
          </button>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Leads</h1>
          <p className="text-sm text-slate-500">Manage your sales leads and contacts</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/5">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Agent
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700">
                <span role="img" aria-hidden="true">
                  👤
                </span>
                <input className="w-full border-none bg-transparent outline-none" defaultValue="sam" />
              </div>
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Status
              <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none">
                <option>All Status</option>
              </select>
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 md:col-span-2 lg:col-span-2">
              Search
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700">
                <span role="img" aria-hidden="true">
                  🔍
                </span>
                <input className="w-full border-none bg-transparent outline-none" placeholder="Search leads by name, phone..." />
              </div>
            </label>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Minutes Remaining
              <div className="mt-2 rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700">
                1 min
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Import CSV
            </button>
            <button
              type="button"
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-violet-500"
            >
              + Add Lead
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 py-12 text-center text-sm text-slate-500">
            <p className="font-semibold text-slate-700">No leads found.</p>
            <p>Create your first lead to get started.</p>
          </div>
        </div>
      </main>
    </SidebarLayout>
  )
}

export default LeadsPage

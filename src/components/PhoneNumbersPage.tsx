import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type PhoneNumbersPageProps = {
  onNavigate: (view: AuthenticatedView) => void
  onSignOut: () => void
}

const PhoneNumbersPage = ({ onNavigate, onSignOut }: PhoneNumbersPageProps) => {
  const stats = [
    { label: 'Configured Providers', value: '0', icon: '⚙', color: 'text-violet-600' },
    { label: 'Owned Numbers', value: '0', icon: '📞', color: 'text-emerald-600' },
    { label: 'Monthly Cost', value: '$0.00', icon: '💲', color: 'text-rose-600' },
  ]

  const tabs = ['Overview', 'Providers', 'Owned Numbers']

  return (
    <SidebarLayout active="phoneNumbers" onNavigate={onNavigate} onSignOut={onSignOut}>
      <main className="space-y-6 px-4 py-6 lg:px-10 lg:py-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-indigo-700 shadow-sm shadow-indigo-100 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold">Demo Account: 4/5 agents, 5/5 calls remaining</p>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700">
              Minutes Remaining <span className="text-indigo-500">1 min</span>
            </div>
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Add Provider
            </button>
            <button
              type="button"
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-violet-500"
            >
              Browse Numbers
            </button>
            <button
              type="button"
              className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow shadow-indigo-600/30 transition hover:bg-indigo-500"
            >
              Upgrade Now
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Phone Numbers</h1>
          <p className="text-sm text-slate-500">Manage your phone number providers and inventory</p>
        </div>

        <div className="flex flex-wrap gap-4 border-b border-slate-100 pb-2 text-sm font-semibold text-slate-500">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={`flex items-center gap-2 rounded-full px-4 py-2 ${
                index === 0 ? 'bg-white text-violet-600 shadow' : 'hover:text-slate-800'
              }`}
            >
              {tab === 'Overview' ? '⭐' : tab === 'Providers' ? '⚙' : '📞'}
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-slate-100 bg-white px-6 py-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{stat.label}</p>
              <div className="mt-2 flex items-center gap-3 text-3xl font-semibold text-slate-900">
                <span className={stat.color}>{stat.icon}</span>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6 shadow-2xl shadow-indigo-100/60">
          <h2 className="text-lg font-semibold text-indigo-900">Get Started with Phone Numbers</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-indigo-800">
            <li>Add your Twilio or Plivo provider credentials.</li>
            <li>Browse and purchase available phone numbers.</li>
            <li>Assign numbers to your agents for inbound/outbound calling.</li>
          </ol>
          <button
            type="button"
            className="mt-4 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-violet-500"
          >
            Add Your First Provider
          </button>
        </div>
      </main>
    </SidebarLayout>
  )
}

export default PhoneNumbersPage

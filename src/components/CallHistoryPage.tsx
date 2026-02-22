import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type CallHistoryPageProps = {
  onNavigate: (view: AuthenticatedView) => void
  onSignOut: () => void
}

const CallHistoryPage = ({ onNavigate, onSignOut }: CallHistoryPageProps) => {
  return (
    <SidebarLayout active="callHistory" onNavigate={onNavigate} onSignOut={onSignOut}>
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
          <h1 className="text-2xl font-semibold text-slate-900">Call History</h1>
          <p className="text-sm text-slate-500">View and analyze all call interactions</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/5">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {['Agent', 'Date Range', 'Min Duration', 'Outcome', 'Search'].map((label) => (
              <label key={label} className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {label}
                {label === 'Search' ? (
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700">
                    <span role="img" aria-hidden="true">
                      🔍
                    </span>
                    <input className="w-full border-none bg-transparent outline-none" placeholder="Search leads, agents, summary..." />
                  </div>
                ) : (
                  <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none">
                    <option>
                      {label === 'Agent'
                        ? 'sam'
                        : label === 'Date Range'
                        ? 'All time'
                        : label === 'Min Duration'
                        ? 'All Durations'
                        : 'All Outcomes'}
                    </option>
                  </select>
                )}
              </label>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
              Minutes Remaining <span className="text-slate-400">1 min</span>
            </div>
            <button
              type="button"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
            >
              Export CSV
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { label: 'Total Calls', value: '1', color: 'bg-indigo-50 text-indigo-600', icon: '📞' },
            { label: 'Pick-up Rate', value: '100%', color: 'bg-emerald-50 text-emerald-600', icon: '%' },
            { label: 'Avg Attempts', value: '0.0', color: 'bg-amber-50 text-amber-600', icon: '⏱' },
          ].map((card) => (
            <div
              key={card.label}
              className={`flex items-center gap-4 rounded-2xl border border-slate-100 px-4 py-3 shadow-sm ${card.color}`}
            >
              <span className="text-2xl">{card.icon}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{card.label}</p>
                <p className="text-xl font-semibold">{card.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  {[
                    'Date/Time',
                    'Agent',
                    'Lead',
                    'Phone',
                    'Call Status',
                    'Call Outcome',
                    'Duration',
                    'Call Type',
                    'Fields Extracted by AI',
                    'Key Points',
                    'Next Actions',
                    'Urgency',
                    'Purpose',
                    'Actions',
                  ].map((header) => (
                    <th key={header} className="pb-3">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="py-4">
                    <p className="font-semibold text-slate-900">Nov 27, 2025</p>
                    <p className="text-xs text-slate-500">01:34 PM</p>
                  </td>
                  <td className="py-4 text-slate-600">sam</td>
                  <td className="py-4 text-slate-600">Browser Call</td>
                  <td className="py-4 text-slate-500">N/A</td>
                  <td className="py-4">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                      completed
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      answered
                    </span>
                  </td>
                  <td className="py-4 text-slate-600">⏱ 1:02</td>
                  <td className="py-4">
                    <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-600">
                      Outbound
                    </span>
                  </td>
                  <td className="py-4 text-slate-400">-</td>
                  <td className="py-4">
                    <div className="space-y-1">
                      <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                        Customer provided pickup zip
                      </span>
                      <button type="button" className="text-xs font-semibold text-violet-500">
                        +2 more
                      </button>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Clarify acceptable load types
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
                      High
                    </span>
                  </td>
                  <td className="py-4 text-slate-600">Inquiry about load rate for shipment</td>
                  <td className="py-4">
                    <button
                      type="button"
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Raw data
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </SidebarLayout>
  )
}

export default CallHistoryPage

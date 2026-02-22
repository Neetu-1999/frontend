import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type AnalyticsPageProps = {
  onNavigate: (view: AuthenticatedView) => void
  onSignOut: () => void
}

const AnalyticsPage = ({ onNavigate, onSignOut }: AnalyticsPageProps) => {
  const statCards = [
    { label: 'Customers', value: '3,782', delta: '+11.01%', positive: true },
    { label: 'Orders', value: '5,359', delta: '-9.05%', positive: false },
  ]

  const orders = [
    { product: 'MacBook Pro 13"', variants: '2 Variants', category: 'Laptop', price: '$2399.00', status: 'Delivered' },
    { product: 'Apple Watch Ultra', variants: '1 Variant', category: 'Watch', price: '$879.00', status: 'Pending' },
    { product: 'iPhone 15 Pro Max', variants: '2 Variants', category: 'SmartPhone', price: '$1869.00', status: 'Delivered' },
    { product: 'iPad Pro 3rd Gen', variants: '2 Variants', category: 'Electronics', price: '$1699.00', status: 'Canceled' },
    { product: 'AirPods Pro 2nd Gen', variants: '1 Variant', category: 'Accessories', price: '$240.00', status: 'Delivered' },
  ]

  const statuses: Record<string, string> = {
    Delivered: 'bg-emerald-50 text-emerald-600',
    Pending: 'bg-amber-50 text-amber-600',
    Canceled: 'bg-rose-50 text-rose-600',
  }

  return (
    <SidebarLayout active="analytics" onNavigate={onNavigate} onSignOut={onSignOut}>
      <main className="space-y-6 px-4 py-6 lg:px-10 lg:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-indigo-700 shadow-sm shadow-indigo-100">
          <p className="font-semibold">Insights updated · 3m ago</p>
          <button className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow shadow-indigo-600/30 transition hover:bg-indigo-500">
            Download Report
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {statCards.map((card) => (
            <div key={card.label} className="rounded-3xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">{card.label}</p>
              <div className="mt-2 flex items-center gap-3">
                <p className="text-3xl font-semibold text-slate-900">{card.value}</p>
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    card.positive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {card.delta}
                </span>
              </div>
            </div>
          ))}
          <div className="rounded-3xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Monthly Target</p>
            <div className="mt-6 flex flex-col items-center gap-4">
              <div className="relative h-32 w-32">
                <div className="absolute inset-0 rounded-full border-[10px] border-slate-100" />
                <div className="absolute inset-0 rounded-full border-[10px] border-violet-400 border-t-transparent rotate-[-45deg]" />
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-semibold text-slate-900">
                  75.55%
                </div>
              </div>
              <p className="text-sm text-slate-500">You earn $3287 today, it’s higher than last month.</p>
              <div className="flex w-full justify-between text-xs text-slate-500">
                <div>
                  Target <span className="font-semibold text-rose-500">$20K</span>
                </div>
                <div>
                  Revenue <span className="font-semibold text-emerald-500">$20K</span>
                </div>
                <div>
                  Today <span className="font-semibold text-emerald-500">$20K</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-900">Monthly Sales</p>
            </div>
            <div className="mt-6 grid grid-cols-12 gap-2 text-center text-slate-500">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, idx) => (
                <div key={month} className="flex flex-col items-center gap-1 text-xs">
                  <div
                    className="w-4 rounded-full bg-violet-500"
                    style={{ height: `${40 + ((idx * 37) % 120)}px` }}
                  />
                  {month}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-900">Statistics</p>
              <div className="flex gap-2 rounded-full border border-slate-100 p-1 text-xs font-semibold text-slate-500">
                {['Monthly', 'Quarterly', 'Annually'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    className={`rounded-full px-3 py-1 ${idx === 0 ? 'bg-indigo-50 text-indigo-600' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 h-48 rounded-2xl bg-gradient-to-b from-violet-200 to-transparent p-4">
              <div className="flex h-full items-end justify-between">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <div key={idx} className="w-4 rounded-full bg-violet-400" style={{ height: `${60 + idx * 8}px` }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold text-slate-900">Customers Demographic</p>
            <p className="text-sm text-slate-500">Number of customers based on country</p>
            <div className="mt-6 h-48 rounded-2xl bg-slate-50" />
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>🇺🇸 USA</span>
                <span>79%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>🇫🇷 France</span>
                <span>23%</span>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-rose-500">Recent</p>
                <p className="text-lg font-semibold text-slate-900">Orders</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
                  Filter
                </button>
                <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
                  See all
                </button>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              {orders.map((order) => (
                <div key={order.product} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900">{order.product}</p>
                    <span className="text-xs text-slate-500">{order.variants}</span>
                  </div>
                  <p className="text-slate-500">{order.category}</p>
                  <p className="font-semibold text-slate-900">{order.price}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statuses[order.status]}`}>
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </SidebarLayout>
  )
}

export default AnalyticsPage

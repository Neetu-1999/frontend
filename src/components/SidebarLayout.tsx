import type { ReactNode } from 'react'

export type AuthenticatedView =
  | 'dashboard'
  | 'leads'
  | 'callHistory'
  | 'phoneNumbers'
  | 'knowledgeBase'
  | 'analytics'

type SidebarLayoutProps = {
  active: AuthenticatedView
  onNavigate?: (view: AuthenticatedView) => void
  onSignOut?: () => void
  children: ReactNode
}

const primaryMenu: { label: string; key: AuthenticatedView }[] = [
  { key: 'dashboard', label: 'Campaigns' },
  { key: 'leads', label: 'Leads' },
  { key: 'callHistory', label: 'Call History' },
  { key: 'phoneNumbers', label: 'Phone Numbers' },
  { key: 'knowledgeBase', label: 'Knowledge Base' },
]

const secondaryMenu = ['Analytics', 'UI Elements', 'Authentication']

const iconColors = ['bg-violet-100 text-violet-500', 'bg-blue-100 text-blue-500', 'bg-rose-100 text-rose-500']

const SidebarLayout = ({ active, onNavigate, onSignOut, children }: SidebarLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="hidden w-72 flex-col border-r border-slate-100 bg-white px-6 py-8 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-lg font-bold text-indigo-600">
            CL
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">ValueConv </p>
            {/* <p className="text-xs uppercase tracking-widest text-slate-400">Voice AI</p> */}
          </div>
        </div>

        <nav className="mt-10 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Menu</p>
            <div className="mt-3 space-y-1">
              {primaryMenu.map((item, idx) => {
                const isActive = item.key === active
                const isNavigable =
                  item.key === 'dashboard' ||
                  item.key === 'leads' ||
                  item.key === 'callHistory' ||
                  item.key === 'phoneNumbers' ||
                  item.key === 'knowledgeBase'
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                    onClick={isNavigable && onNavigate ? () => onNavigate(item.key as AuthenticatedView) : undefined}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                        iconColors[idx % iconColors.length]
                      }`}
                    >
                      {item.label.charAt(0)}
                    </span>
                    <span className="flex-1 text-left">{item.label}</span>
                    <span className="text-slate-400">⌄</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Others</p>
            <div className="mt-3 space-y-1">
              {secondaryMenu.map((item, idx) => {
                const isAnalytics = item === 'Analytics'
                return (
                  <button
                    key={item}
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    onClick={isAnalytics && onNavigate ? () => onNavigate('analytics') : undefined}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                        iconColors[(idx + 1) % iconColors.length]
                      }`}
                    >
                      {item.charAt(0)}
                    </span>
                    <span className="flex-1 text-left">{item}</span>
                    <span className="text-slate-400">⌄</span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        <div className="mt-auto space-y-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Account</p>
            <p className="mt-2 font-semibold text-slate-900">kartik</p>
            <p className="text-slate-500">kartikey.creed@gmail.com</p>
          </div>
          <p>Need help? connect@conversalabs.com</p>
          <button
            type="button"
            className="w-full rounded-xl border border-slate-200 py-2 font-semibold text-slate-700 transition hover:bg-slate-100"
            onClick={onSignOut}
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1">{children}</div>
    </div>
  )
}

export default SidebarLayout

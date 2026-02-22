import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type KnowledgeBasePageProps = {
  onNavigate: (view: AuthenticatedView) => void
  onSignOut: () => void
}

const KnowledgeBasePage = ({ onNavigate, onSignOut }: KnowledgeBasePageProps) => {
  return (
    <SidebarLayout active="knowledgeBase" onNavigate={onNavigate} onSignOut={onSignOut}>
      <main className="space-y-6 px-4 py-6 lg:px-10 lg:py-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-indigo-700 shadow-sm shadow-indigo-100 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold">Demo Account: 4/5 agents, 5/5 calls remaining</p>
          <div className="rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700">
            Minutes Remaining <span className="text-indigo-500">1 min</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-slate-900">Knowledge Base</h1>
          <p className="text-sm text-slate-500">Organize documents into Knowledge Bases for your voice AI agents</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="text-sm font-semibold text-slate-600">
              Knowledge Bases <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">0</span>
            </div>
            <button
              type="button"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
            >
              + New
            </button>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[320px,1fr]">
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-12 text-center text-sm text-slate-500">
              <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-2xl text-slate-500 mx-auto"
              >
                +
              </button>
              <p className="mt-4 font-semibold text-slate-700">No Knowledge Bases yet</p>
              <p>Create your first KB to get started</p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-12 text-center text-sm text-slate-500">
              <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-2xl text-slate-500 mx-auto"
              >
                ⬆
              </button>
              <p className="mt-4 font-semibold text-slate-700">Select a Knowledge Base</p>
              <p>Choose a knowledge base from the list to view and manage its documents.</p>
            </div>
          </div>
        </div>
      </main>
    </SidebarLayout>
  )
}

export default KnowledgeBasePage

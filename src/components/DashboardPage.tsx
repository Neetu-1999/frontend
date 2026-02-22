import { useState } from 'react'
import SidebarLayout, { type AuthenticatedView } from './SidebarLayout'

type DashboardPageProps = {
  onSignOut?: () => void
  onNavigate?: (view: AuthenticatedView) => void
}

type ExtractionField = {
  id: string
  name: string
  description: string
}

const steps = ['Prompt Builder', 'Conversation Flow', 'Custom Analytics', 'Configuration']

const conversationSample = `### B3. Follow-Up
- Agent response: "I will check it with my guy and if he has it, then I will tell you."
- Customer follow-up: "Give me some time and my brother will also contact you on this phone."

### B4. Confirmation
- Agent response: "Okay, no problem. Thank you."

---

## Edge Case Handling
| Situation | Response |
| Customer insists on $350 but agent needs $400 | "Let me check with my team and get back to you." |
| Customer requests later delivery time | "I’ll see if we can accommodate that and confirm with you shortly." |
| Customer requires inspection but it’s unavailable | "I’ll check with my team and let you know if we can arrange that." |`

const DashboardPage = ({ onSignOut, onNavigate }: DashboardPageProps) => {
  const [showBuilder, setShowBuilder] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [fields, setFields] = useState<ExtractionField[]>([
    { id: 'field-0', name: '', description: '' },
  ])

  const handleClose = () => {
    setShowBuilder(false)
    setCurrentStep(0)
  }

  const handleFieldChange = (id: string, key: keyof ExtractionField, value: string) => {
    setFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, [key]: value } : field)),
    )
  }

  const addField = () => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString()
    setFields((prev) => [...prev, { id, name: '', description: '' }])
  }

  const removeField = (id: string) => {
    setFields((prev) => (prev.length > 1 ? prev.filter((field) => field.id !== id) : prev))
  }

const truncateWords = (text = "", wordLimit = 10) => {
  if (!text) return "";

  const words = text.split(" ");
  if (words.length <= wordLimit) return text;

  return words.slice(0, wordLimit).join(" ") + "...";
};
  
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="grid gap-4 rounded-2xl border border-slate-200 p-6">
            <div className="grid gap-4 md:grid-cols-4">
              {['Voice', 'Call Type', 'Role', 'Industry'].map((label) => (
                <label key={label} className="text-sm font-semibold text-slate-700">
                  {label}:<span className="text-rose-500">*</span>
                  <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:border-violet-500 focus:outline-none">
                    <option>Select...</option>
                  </select>
                </label>
              ))}
            </div>

            <label className="text-sm font-semibold text-slate-700">
              Agent Objective
              <textarea
                rows={3}
                placeholder="e.g., Schedule a product demo, Collect customer feedback..."
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
              />
            </label>

            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Agent Identity
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Agent Name
                  <input
                    type="text"
                    placeholder="Enter agent name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
                  />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Language
                  <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:border-violet-500 focus:outline-none">
                    <option>Starts with English then adapts</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Company Information</span>
                <button
                  type="button"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:bg-slate-50"
                >
                  ✺ Fill with AI
                </button>
              </div>
              <label className="text-sm font-semibold text-slate-700">
                Company Name
                <input
                  type="text"
                  placeholder="Enter company name"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
                />
              </label>
              <textarea
                rows={4}
                placeholder="Enter company information..."
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <label className="text-sm font-semibold text-slate-700">
              Welcome Message
              <input
                type="text"
                placeholder="Hi, I'm [Agent Name] calling you from [Company Name]"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
              />
            </label>

            <label className="text-sm font-semibold text-slate-700">
              Current Timezone
              <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:border-violet-500 focus:outline-none">
                <option>Asia/Kolkata</option>
              </select>
            </label>
          </div>
        )
      case 1:
        return (
          <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-slate-100 p-2 text-indigo-600">🗨</div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Conversation Flow</h3>
                  <p className="text-sm text-slate-500">
                    Define the structure of your agent&apos;s conversations. Upload or paste transcripts and let AI craft the flow.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {['Paste Transcript/Script', 'Upload Recording', 'Booking Prompt'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-violet-500 hover:text-violet-600"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <textarea
                rows={12}
                defaultValue={conversationSample}
                className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-600">Functions</p>
                  <p className="text-xs text-slate-500">
                    Define custom functions for your agent to execute during calls.
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-600"
                >
                  View Docs
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-semibold text-slate-800">📞 end_call</p>
                  <p className="text-sm text-slate-500">End the current call gracefully.</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-semibold text-slate-800">🧾 create_ticket</p>
                  <p className="text-sm text-slate-500">Log a support ticket with captured data.</p>
                </div>
              </div>

              <button
                type="button"
                className="mt-4 w-full rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
              >
                + Add Function
              </button>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4">
              {['Track fields', 'Capture insights', 'Exportable structured data'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-lg font-semibold text-slate-900">Custom Analytics</p>
                <p className="text-sm text-slate-500">
                  Post-call tasks to extract structured information from every conversation.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-slate-100 p-2 text-indigo-600">📋</div>
                  <div>
                    <p className="text-base font-semibold text-slate-800">Extraction Fields</p>
                    <p className="text-sm text-slate-500">
                      Specify the fields you want AI to pull out after each call.
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {fields.map((field) => (
                    <div key={field.id} className="grid gap-3 md:grid-cols-[1fr,1fr,auto]">
                      <input
                        value={field.name}
                        onChange={(e) => handleFieldChange(field.id, 'name', e.target.value)}
                        placeholder="e.g., customer_name, email, phone_number"
                        className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
                      />
                      <textarea
                        value={field.description}
                        onChange={(e) => handleFieldChange(field.id, 'description', e.target.value)}
                        placeholder="e.g., Extract the customer's full name from the conversation"
                        className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeField(field.id)}
                        className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
                          fields.length === 1
                            ? 'cursor-not-allowed border-slate-100 text-slate-300'
                            : 'border-rose-100 text-rose-500'
                        }`}
                        disabled={fields.length === 1}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addField}
                  className="mt-4 w-full rounded-xl border border-dashed border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-violet-400"
                >
                  + Add Field
                </button>

                <div className="mt-4 flex flex-col gap-2 text-sm text-slate-500">
                  <button
                    type="button"
                    className="rounded-xl bg-slate-200/60 px-4 py-2 font-semibold text-slate-400 cursor-not-allowed"
                  >
                    Save Fields
                  </button>
                  <p>Please create or update the agent first before saving extraction fields.</p>
                </div>
              </div>
            </div>
          </div>
        )
      case 3:
      default:
        return (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Configuration</h3>
            <p className="mt-2 text-sm text-slate-500">
              Review final settings like deployment schedule, escalation routing, and publishing preferences.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-slate-600">
              <li>Assign agent to campaign and fallback owners.</li>
              <li>Configure availability windows and throttling.</li>
              <li>Enable final QA confirmation before publishing.</li>
            </ul>
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              Coming soon: deployment toggles, webhook callbacks, and audit controls.
            </div>
          </div>
        )
    }
  }

  return (
    <SidebarLayout active="dashboard" onNavigate={onNavigate} onSignOut={onSignOut}>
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

        {/* <div>
          <h2 className="text-2xl font-semibold text-slate-900">All Campaigns</h2>
          <p className="text-sm text-slate-500">Manage your voice AI campaigns and agents</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow">
          <span className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
            Minutes Remaining <strong className="text-slate-900">1 min</strong>
          </span>
          <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none">
            <option>All Call Types</option>
            <option>Web</option>
            <option>Phone</option>
          </select>
          <input
            placeholder="Search by name..."
            className="flex-1 min-w-[180px] rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none"
          />
          <button
            type="button"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
            onClick={() => setShowBuilder(true)}
          >
            Create Agent
          </button>
        </div> */}


<div className="w-full">

  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

    <div>
      <h2 className="text-2xl font-semibold text-slate-900">
        All Campaigns
      </h2>
      <p className="text-sm text-slate-500">
        Manage your voice AI campaigns and agents
      </p>
    </div>

    <div className="
        flex flex-col gap-3
        sm:flex-row sm:flex-wrap
        lg:flex-nowrap
        lg:items-center
      ">

      <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600">
        Minutes Remaining <strong className="text-slate-900">1 min</strong>
      </span>

      <select className="shrink-0 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-violet-500 focus:outline-none">
        <option>All Call Types</option>
        <option>Web</option>
        <option>Phone</option>
      </select>

      <input
        placeholder="Search by name..."
        className="
          w-full
          sm:flex-1
          rounded-xl border border-slate-200
          px-3 py-2 text-sm text-slate-700
          focus:border-violet-500 focus:outline-none
        "
      />

      <button
        type="button"
        className="shrink-0 rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        onClick={() => setShowBuilder(true)}
      >
        Create Agent
      </button>

    </div>
  </div>

</div>
<div className="rounded-2xl bg-white shadow-sm border border-slate-200">
  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      
      {/* Header */}
      <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
        <tr>
          <th className="px-6 py-4 font-medium">Campaign Name</th>
          <th className="px-6 py-4 font-medium">Status</th>
          <th className="px-6 py-4 font-medium">Purpose</th>
          <th className="px-6 py-4 font-medium">Sales Cycle</th>
          <th className="px-6 py-4 font-medium">Call Type</th>
          <th className="px-6 py-4 font-medium">Phone</th>
          <th className="px-6 py-4 font-medium">Call Flow</th>
          <th className="px-6 py-4 font-medium">Summary</th>
        </tr>
      </thead>

      {/* Body */}
      <tbody className="divide-y divide-slate-100">

        <tr className="hover:bg-slate-50 transition">
          
          {/* Campaign Name */}
          <td className="px-6 py-4">
            <p className="font-semibold text-slate-900">sam</p>
            <p className="text-xs text-slate-500">Campaign #001</p>
          </td>

          {/* Status */}
          <td className="px-6 py-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active
            </span>
          </td>

          {/* Purpose */}
          <td className="px-6 py-4 text-slate-600">
            Customer Support
          </td>

          {/* Sales Cycle */}
          <td className="px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
                Disabled
              </span>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-600">
                Enabled
              </span>
            </div>
          </td>

          {/* Call Type */}
          <td className="px-6 py-4">
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-600">
              Web
            </span>
          </td>

          {/* Phone */}
          <td className="px-6 py-4 text-slate-500">
            -
          </td>

          {/* Call Flow */}
          <td className="px-6 py-4">
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              View Flow
            </button>
          </td>

          {/* Summary */}
         <td className="px-6 py-4 text-slate-600">
  {truncateWords(
    "Hi, I'm sam calling you from ValueLoads and this is a demo campaign for testing purpose",
    10
  )}
</td>
        </tr>

      </tbody>
    </table>
  </div>
</div>
      </main>
      {showBuilder && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-5xl rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
              <div>
                <p className="text-2xl font-semibold text-slate-900">Prompt Builder</p>
                <p className="text-sm text-slate-500">Configure your new voice agent</p>
              </div>
              <button
                type="button"
                className="text-slate-400 transition hover:text-slate-600"
                onClick={handleClose}
              >
                ✕
              </button>
            </div>

            <div className="flex justify-between border-b border-slate-100 px-8 py-4 text-sm font-semibold text-slate-500">
              {steps.map((label, index) => {
                const state =
                  currentStep > index
                    ? 'completed'
                    : currentStep === index
                      ? 'active'
                      : 'upcoming'
                return (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border text-base ${
                        state === 'completed'
                          ? 'border-green-500 bg-green-500 text-white'
                          : state === 'active'
                            ? 'border-violet-500 text-violet-600'
                            : 'border-slate-200 text-slate-400'
                      }`}
                    >
                      {state === 'completed' ? '✓' : index + 1}
                    </span>
                    <p className={state === 'active' ? 'text-slate-900' : ''}>{label}</p>
                  </div>
                )
              })}
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-8 py-8">{renderStepContent()}</div>

            <div className="flex items-center justify-between border-t border-slate-100 px-8 py-4">
              {currentStep > 0 ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-slate-500 hover:text-slate-700"
                  onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                >
                  ← Back
                </button>
              ) : (
                <button
                  type="button"
                  className="text-sm font-semibold text-slate-500 hover:text-slate-700"
                  onClick={handleClose}
                >
                  Cancel
                </button>
              )}

              <button
                type="button"
                className="rounded-2xl bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
                onClick={() => {
                  if (currentStep < steps.length - 1) {
                    setCurrentStep((prev) => prev + 1)
                  } else {
                    handleClose()
                  }
                }}
              >
                {currentStep === steps.length - 1 ? 'Publish' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      )}
    </SidebarLayout>
  )
}

export default DashboardPage

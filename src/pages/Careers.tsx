import { useEffect, useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { getWhatsAppChatUrl } from '../config/whatsapp'
import { cmsService, type CmsRecord } from '../services/cmsService'

function toCareer(record: CmsRecord) {
  const department = String(record.department || '').trim()
  const requirements = record.requirements || record.skills || ''

  return {
    id: record.id,
    title: String(record.name || record.title || 'Open position'),
    category: String(record.category || '').trim() || department || 'General',
    department,
    location: String(record.location || 'Pune'),
    type: String(record.jobType || record.type || 'Full-time')
      .replace(/^full time$/i, 'Full-time')
      .replace(/^part time$/i, 'Part-time'),
    description: String(record.description || record.shortDescription || ''),
    requirements: (Array.isArray(requirements) ? requirements : String(requirements).split(/\n|,/))
      .map((requirement) => requirement.trim()).filter(Boolean),
    salary: String(record.salary || ''),
    hiringProcess: String(record.hiringProcess || '').trim(),
  }
}

const selectClass = 'min-h-11 w-full appearance-none rounded-lg border border-neutral-300 bg-white py-2 pl-3 pr-9 text-base text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900'
const whatsappClass = 'inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900'

export default function Careers() {
  const [records, setRecords] = useState(() => cmsService.published('hiring'))
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('')

  useEffect(() => {
    let active = true

    cmsService.sync('hiring').then(() => {
      if (!active) return
      setRecords(cmsService.published('hiring'))
      setStatus('ready')
    }).catch(() => {
      if (active) setStatus('error')
    })

    return () => { active = false }
  }, [])

  const careers = records.map(toCareer)
  const categories = [...new Map(careers.map((career) => [career.category.toLowerCase(), career.category]))]
    .sort(([, first], [, second]) => first.localeCompare(second))
  const types = [...new Set(careers.map((career) => career.type))].sort()
  const visibleCareers = careers.filter((career) => (
    (!category || career.category.toLowerCase() === category) && (!type || career.type === type)
  ))
  const emptyMessage = careers.length > 0 ? 'No positions match these filters.' : {
    loading: 'Loading open positions…',
    ready: 'There are no open positions right now.',
    error: 'Open positions could not load. Please try again later.',
  }[status]
  const enquiryUrl = getWhatsAppChatUrl('Hi Unseen Studios, I’d like to enquire about career opportunities.')

  return (
    <section aria-labelledby="career-openings-title" className="bg-[#faf9f4] px-5 py-14 text-neutral-900 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="career-openings-title" className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Open positions
            </h2>
            {enquiryUrl && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700">
                Choose a role to start your application. You can attach your CV in the WhatsApp chat.
              </p>
            )}
          </div>
          {enquiryUrl && (
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" className={whatsappClass}>
              <MessageCircle size={18} aria-hidden="true" /> Careers enquiries on WhatsApp
            </a>
          )}
        </div>

        {careers.length > 0 && (
          <div className="mb-6 flex flex-wrap items-end gap-4">
            <label className="grid w-full max-w-64 gap-2 text-sm font-semibold">
              Category
              <span className="relative">
                <select className={selectClass} value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">All categories</option>
                  {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </span>
            </label>
            <label className="grid w-full max-w-64 gap-2 text-sm font-semibold">
              Job type
              <span className="relative">
                <select className={selectClass} value={type} onChange={(event) => setType(event.target.value)}>
                  <option value="">All job types</option>
                  {types.map((jobType) => <option key={jobType} value={jobType}>{jobType}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </span>
            </label>
            {(category || type) && (
              <button
                type="button"
                className="min-h-11 px-2 text-sm font-semibold underline underline-offset-4"
                onClick={() => { setCategory(''); setType('') }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {visibleCareers.length === 0 && (
          <p role="status" className="rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-700">
            {emptyMessage}
          </p>
        )}

        <div className="space-y-4">
          {visibleCareers.map((career) => {
            const applicationUrl = getWhatsAppChatUrl([
              `Hi Unseen Studios, I’d like to apply for the ${career.title} role.`,
              `Category: ${career.category}`,
              '',
              'Name:',
              'Relevant experience:',
            ].join('\n'))
            const details = [
              career.category,
              career.department.toLowerCase() === career.category.toLowerCase() ? '' : career.department,
              career.location,
              career.type,
              career.salary,
            ].filter(Boolean)

            return (
              <article key={career.id} className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight">{career.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{details.join(' · ')}</p>
                  </div>
                  {applicationUrl && (
                    <a
                      href={applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apply for ${career.title} on WhatsApp`}
                      className={whatsappClass}
                    >
                      <MessageCircle size={18} aria-hidden="true" /> Apply on WhatsApp
                    </a>
                  )}
                </div>

                {career.description && <p className="mt-5 max-w-3xl whitespace-pre-line text-base leading-relaxed text-neutral-700">{career.description}</p>}
                {career.requirements.length > 0 && (
                  <div className="mt-5">
                    <h4 className="font-semibold">Requirements</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">
                      {career.requirements.map((requirement, index) => <li key={`${index}-${requirement}`}>{requirement}</li>)}
                    </ul>
                  </div>
                )}
                {career.hiringProcess && (
                  <div className="mt-5">
                    <h4 className="font-semibold">Hiring process</h4>
                    <p className="mt-2 max-w-3xl whitespace-pre-line leading-relaxed text-neutral-700">{career.hiringProcess}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

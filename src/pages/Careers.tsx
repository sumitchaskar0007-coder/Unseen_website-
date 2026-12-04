import { useEffect, useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { getWhatsAppChatUrl } from '../config/whatsapp'
import { withBuiltInCareers } from '../data/careerListings'
import { cmsService, type CmsRecord, type CmsValue } from '../services/cmsService'

const groups = [
  { id: 'openings', title: 'Current Job Openings' },
  { id: 'full-time', title: 'Full-Time Career Opportunities' },
  { id: 'internships', title: 'Internship Opportunities' },
] as const

function readList(value: CmsValue | undefined) {
  const text = String(value || '')
  const entries = Array.isArray(value) ? value : text.split(text.includes('\n') ? '\n' : ',')
  return entries.map((entry) => entry.trim()).filter(Boolean)
}

function formatJobType(value: string) {
  return value.trim().replace(/^full[ -]time$/i, 'Full-time')
    .replace(/^part[ -]time$/i, 'Part-time').replace(/^contractual$/i, 'Contract')
}

function toCareer(record: CmsRecord) {
  const department = String(record.department || '').trim()
  const jobTypes = String(record.jobType || record.type || 'Full-time').split('/').map(formatJobType).filter(Boolean)
  const group = jobTypes.includes('Internship') ? 'internships' : record.careerGroup === 'full-time' ? 'full-time' : 'openings'

  return {
    id: record.id,
    title: String(record.name || record.title || 'Open position'),
    category: String(record.category || '').trim() || department || 'General',
    department,
    location: String(record.location || 'Pune'),
    jobTypes,
    group,
    experience: String(record.experience || '').trim(),
    description: String(record.description || record.shortDescription || ''),
    responsibilities: readList(record.responsibilities),
    requirements: readList(record.requirements || record.skills),
    salary: String(record.salary || ''),
    hiringProcess: String(record.hiringProcess || '').trim(),
  }
}

const selectClass = 'min-h-11 w-full appearance-none rounded-lg border border-neutral-300 bg-white py-2 pl-3 pr-9 text-base text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900'
const whatsappClass = 'inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900'
const sectionClass = 'bg-[#faf9f4] px-5 py-14 text-neutral-900 sm:px-8 sm:py-20'
const headingClass = 'font-display text-4xl font-bold tracking-tight sm:text-5xl'

const benefits = [
  ['Creativity Meets Technology', 'Work at the intersection of artificial intelligence, technology, design, digital marketing and media production.'],
  ['Meaningful Projects', 'Contribute to innovative products, creative campaigns, digital platforms and professional media productions.'],
  ['Professional Growth', 'Develop your expertise, explore emerging technologies and expand your professional capabilities.'],
  ['Collaborative Work Environment', 'Collaborate with multidisciplinary teams that value creativity, innovation, ownership and execution.'],
  ['Build the Future', 'Be part of an organization focused on creating impactful digital experiences and technology-driven solutions.'],
] as const

const applicants = [
  'Experienced professionals seeking new career opportunities.',
  'Creative, marketing and technology professionals.',
  'AI enthusiasts and software development professionals.',
  'Fresh graduates and final-year students.',
  'Individuals passionate about innovation, design, media and technology.',
  'Candidates who demonstrate creativity, ownership and a willingness to learn.',
]

const recruitmentSteps = [
  ['Submit Your Application', 'Choose a position, open WhatsApp and send your updated resume, portfolio or relevant work samples.'],
  ['Application Review', 'Our recruitment team reviews your application, experience and suitability for the selected position.'],
  ['Initial Discussion', 'Shortlisted candidates are contacted for an introductory discussion.'],
  ['Skill Assessment', 'Depending on the position, candidates may be asked to complete a technical, creative or role-specific assessment.'],
  ['Final Interview', 'Selected candidates participate in a final discussion with the relevant department or management team.'],
  ['Offer & Onboarding', 'Successful candidates receive an employment or internship offer and information about the onboarding process.'],
] as const

function CareerCard({ career }: { career: ReturnType<typeof toCareer> }) {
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
    career.jobTypes.join(' / '),
    career.experience,
    career.salary,
  ].filter(Boolean)

  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h4 className="font-display text-2xl font-bold tracking-tight">{career.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{details.join(' · ')}</p>
        </div>
        {applicationUrl && (
          <a href={applicationUrl} target="_blank" rel="noopener noreferrer" className={whatsappClass}
            aria-label={`Apply for ${career.title} on WhatsApp`}>
            <MessageCircle size={18} aria-hidden="true" /> Apply on WhatsApp
          </a>
        )}
      </div>
      {career.description && <p className="mt-4 max-w-3xl whitespace-pre-line leading-relaxed text-neutral-700">{career.description}</p>}
      {(career.responsibilities.length > 0 || career.requirements.length > 0 || career.hiringProcess) && (
        <details className="mt-4">
          <summary className="w-fit cursor-pointer py-2 font-semibold underline underline-offset-4">Role details</summary>
          <div className="space-y-5 pb-2 pt-3 text-neutral-700">
            {([
              ['Key Responsibilities', career.responsibilities],
              ['Required Skills & Qualifications', career.requirements],
            ] as const).map(([title, entries]) => entries.length > 0 && (
              <div key={title}>
                <h5 className="font-semibold text-neutral-900">{title}</h5>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {entries.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}
                </ul>
              </div>
            ))}
            {career.hiringProcess && (
              <div>
                <h5 className="font-semibold text-neutral-900">Hiring process</h5>
                <p className="mt-2 max-w-3xl whitespace-pre-line leading-relaxed">{career.hiringProcess}</p>
              </div>
            )}
          </div>
        </details>
      )}
    </article>
  )
}

export default function Careers() {
  const [records, setRecords] = useState(() => cmsService.list<CmsRecord>('hiring'))
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('')

  useEffect(() => {
    let active = true

    cmsService.sync('hiring').then((items) => {
      if (!active) return
      setRecords(items)
      setStatus('ready')
    }).catch(() => {
      if (active) setStatus('error')
    })

    return () => { active = false }
  }, [])

  const careers = status === 'loading' && records.length === 0 ? [] : withBuiltInCareers(records)
    .filter((record) => record.status === 'Open' || record.status === 'Published').map(toCareer)
  const categories = [...new Map(careers.map((career) => [career.category.toLowerCase(), career.category]))]
    .sort(([, first], [, second]) => first.localeCompare(second))
  const types = [...new Set(careers.flatMap((career) => career.jobTypes))].sort()
  const visibleCareers = careers.filter((career) => (
    (!category || career.category.toLowerCase() === category) && (!type || career.jobTypes.includes(type))
  ))
  const emptyMessage = careers.length > 0 ? 'No positions match these filters.' : {
    loading: 'Loading open positions…',
    ready: 'There are no open positions right now.',
    error: 'Open positions could not load. Please try again later.',
  }[status]
  const enquiryUrl = getWhatsAppChatUrl('Hi Unseen Studios, I’d like to enquire about career opportunities.')
  const generalApplicationUrl = getWhatsAppChatUrl('Hi Unseen Studios, I’d like to apply for a position. I can share my resume and work samples here.')
  const profileUrl = getWhatsAppChatUrl('Hi Unseen Studios, I’d like to share my profile for future career opportunities.')

  return (
    <>
      <section aria-labelledby="career-intro-title" className={sectionClass}>
        <div className="mx-auto max-w-6xl">
          <h2 id="career-intro-title" className={`${headingClass} max-w-4xl`}>Create. Innovate. Execute. Grow With Us.</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-neutral-700">
            <p className="text-lg font-semibold text-neutral-900">Build your future with a team that brings creativity, technology and innovation together.</p>
            <p>At Unseen Studios, we are an integrated creative, digital and technology organization focused on delivering impactful brand experiences, innovative digital solutions, AI-powered products and premium media productions.</p>
            <p>We are looking for passionate professionals, creative thinkers, technology enthusiasts and ambitious individuals who are ready to challenge conventional ideas, explore new possibilities and create meaningful work.</p>
          </div>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-base">
            <div><dt className="font-semibold">Work Location</dt><dd className="text-neutral-700">Pune, Maharashtra, India</dd></div>
            <div><dt className="font-semibold">Career Opportunities</dt><dd className="text-neutral-700">Full-Time, Contractual and Internship</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" className={whatsappClass} onClick={() => document.getElementById('career-openings')?.scrollIntoView()}>
              Explore Open Positions
            </button>
            {generalApplicationUrl && <a href={generalApplicationUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Apply Now on WhatsApp</a>}
          </div>
        </div>
      </section>

      <section aria-labelledby="career-benefits-title" className={sectionClass}>
        <div className="mx-auto max-w-6xl">
          <h2 id="career-benefits-title" className={headingClass}>Why Join Unseen Studios?</h2>
          <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <dt className="font-display text-xl font-bold">{title}</dt>
                <dd className="mt-2 leading-relaxed text-neutral-700">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="career-openings" aria-labelledby="career-openings-title" className={`${sectionClass} scroll-mt-24`}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="career-openings-title" className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Current Job Openings
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700">Find an opportunity that matches your skills, interests and career ambitions.</p>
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

          <div className="space-y-10">
            {groups.map(({ id, title }) => {
              const roles = visibleCareers.filter((career) => career.group === id)
              if (!roles.length) return null

              return (
                <div key={id} className="space-y-4">
                  {id === 'openings'
                    ? <h3 className="sr-only">{title}</h3>
                    : <h3 className="font-display text-3xl font-bold tracking-tight">{title}</h3>}
                  {id === 'internships' && (
                    <div className="max-w-3xl space-y-2 leading-relaxed text-neutral-700">
                      <p className="font-semibold text-neutral-900">Start Your Career With Unseen Studios</p>
                      <p>Explore practical learning opportunities, gain industry exposure and develop professional skills by working alongside experienced creative, marketing and technology professionals.</p>
                      <p>Our internship opportunities are designed for students, fresh graduates and aspiring professionals who are eager to learn and contribute to real-world projects.</p>
                    </div>
                  )}
                  {roles.map((career) => <CareerCard key={career.id} career={career} />)}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="career-eligibility-title" className={sectionClass}>
        <div className="mx-auto max-w-6xl">
          <h2 id="career-eligibility-title" className={headingClass}>Who Can Apply?</h2>
          <p className="mt-5 font-semibold">We welcome applications from</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-neutral-700">
            {applicants.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="career-process-title" className={sectionClass}>
        <div className="mx-auto max-w-6xl">
          <h2 id="career-process-title" className={headingClass}>Our Recruitment Process</h2>
          <ol className="mt-7 grid list-decimal gap-x-10 gap-y-6 pl-5 sm:grid-cols-2">
            {recruitmentSteps.map(([title, text]) => (
              <li key={title} className="pl-1 marker:font-semibold">
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-700">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="career-apply-title" className={sectionClass}>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 id="career-apply-title" className={headingClass}>How to Apply</h2>
            <p className="mt-4 font-semibold">Ready to take the next step in your career?</p>
            <p className="mt-3 leading-relaxed text-neutral-700">Choose a role and apply on WhatsApp. Send your updated resume along with your portfolio, GitHub profile, showreel or relevant work samples.</p>
            <p className="mt-2 leading-relaxed text-neutral-700">Only shortlisted candidates will be contacted for the next stage of the recruitment process.</p>
            {generalApplicationUrl && (
              <a href={generalApplicationUrl} target="_blank" rel="noopener noreferrer" className={`${whatsappClass} mt-5`}>Submit Your Application on WhatsApp</a>
            )}
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">Don’t See the Right Opportunity?</h2>
            <p className="mt-4 leading-relaxed text-neutral-700">We are always interested in connecting with talented individuals who are passionate about creativity, innovation and technology.</p>
            <p className="mt-2 leading-relaxed text-neutral-700">Share your profile with us for consideration for future career opportunities at Unseen Studios.</p>
            {profileUrl && (
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={`${whatsappClass} mt-5`}>Submit Your Profile on WhatsApp</a>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="career-next-title" className={sectionClass}>
        <div className="mx-auto max-w-6xl">
          <h2 id="career-next-title" className={headingClass}>Your Next Chapter Starts Here.</h2>
          <p className="mt-4 font-semibold">Bring your ideas. Build your expertise. Create meaningful experiences.</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-neutral-700">Join Unseen Studios and be part of a team where creativity meets technology and ideas become reality.</p>
          <p className="mt-6 font-bold">UNSEEN STUDIOS</p>
          <p className="mt-2 text-neutral-700">Integrated Creative, Digital &amp; Technology Organization</p>
          <p className="mt-2 font-semibold">Create. Innovate. Execute. Grow With Us.</p>
        </div>
      </section>
    </>
  )
}

import { onlineImages } from './onlineImages'

type ServiceItem = {
  title: string
  to: string
  images?: readonly string[]
  aliases?: readonly string[]
}

type ServiceCategory = {
  number: string
  title: string
  summary: string
  services: readonly ServiceItem[]
}

export const primaryServices = {
  it: { title: 'IT Products & Solutions', to: '/services', images: [onlineImages.serverRoom] },
  erp: { title: 'ERP Products & Solutions', to: '/services/erp', images: [onlineImages.analyticsDashboard], aliases: ['ERP Software'] },
  applications: { title: 'Customized Application Development', to: '/services/webdev', images: [onlineImages.codeScreen] },
  ai: { title: 'Customized AI Agents', to: '/services', images: [onlineImages.developerWorkspace], aliases: ['AI Automation'] },
  sales: { title: 'Customized AI-Powered Sales Agents', to: '/services', images: [onlineImages.analytics] },
  website: { title: 'Website Development & Automation', to: '/services/webdev', images: [onlineImages.webDevelopment, onlineImages.codeScreen], aliases: ['Website Development'] },
  marketing: { title: 'Digital Marketing & Campaign Management', to: '/services/marketing', images: [onlineImages.analytics], aliases: ['Digital Marketing'] },
} satisfies Record<string, ServiceItem>

export const normalizeServiceName = (name: string) => name.trim().toLowerCase()

export const serviceCategories: readonly ServiceCategory[] = [
  {
    number: '01',
    title: 'IT, ERP & Application Development',
    summary: 'IT products, ERP platforms and custom applications that connect business operations.',
    services: [primaryServices.it, primaryServices.erp, primaryServices.applications],
  },
  {
    number: '02',
    title: 'AI & Automation',
    summary: 'Custom AI agents that automate business workflows and support sales teams.',
    services: [primaryServices.ai, primaryServices.sales],
  },
  {
    number: '03',
    title: 'Web & Digital Marketing',
    summary: 'Websites, campaigns and search strategies that help businesses reach customers.',
    services: [
      primaryServices.website,
      primaryServices.marketing,
      { title: 'SEO', to: '/services/seo', images: [onlineImages.analyticsDashboard] },
      { title: 'Social Media Marketing', to: '/services/marketing', images: [onlineImages.socialMedia] },
    ],
  },
  {
    number: '04',
    title: 'Business & Strategy',
    summary: 'Clear insights and practical direction for stronger business decisions.',
    services: [
      { title: 'Business Analytics', to: '/services', images: [onlineImages.analyticsDashboard] },
      { title: 'Business Strategy', to: '/services', images: [onlineImages.businessPlanning] },
    ],
  },
  {
    number: '05',
    title: 'Media & Creative Services',
    summary: 'Stories, sound and moving images crafted to make brands memorable.',
    services: [
      { title: 'Documentary Films', to: '/services/film', images: [onlineImages.filmSet] },
      { title: 'Podcasts & Jingles', to: '/services/podcast', images: [onlineImages.podcastStudio] },
      { title: 'Video Advertisements', to: '/services/film', images: [onlineImages.cameraOperator] },
    ],
  },
  {
    number: '06',
    title: 'Public Relations',
    summary: 'Reputation, positioning and communication that build lasting trust.',
    services: [
      { title: 'Personal PR', to: '/services', images: [onlineImages.collaboration] },
      { title: 'Corporate PR', to: '/services', images: [onlineImages.agencyTeam] },
    ],
  },
  {
    number: '07',
    title: 'Campaigns & Outreach',
    summary: 'High-impact communication designed to mobilise audiences at scale.',
    services: [
      { title: 'Political Campaigns', to: '/services/campaign', images: [onlineImages.agencyTeam] },
      { title: 'Bulk SMS Marketing', to: '/services/bulk', images: [onlineImages.socialMedia] },
    ],
  },
]

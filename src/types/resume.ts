export interface WorkExperience {
  company: string
  position: string
  start_date: string
  end_date: string
  description: string
  location: string
  company_logo?: string
  employment_type?: string
  industry?: string
  department?: string
  work_model?: string
  currently_working?: boolean
  achievements?: string
  technologies?: string
  team_size?: string
  supervisor?: string
  salary?: string
  references?: string
}

export interface Education {
  institution: string
  university?: string
  degree: string
  field: string
  country?: string
  start_date?: string
  end_date?: string
  graduation_date?: string
  gpa?: string
  honors?: string
  activities?: string
  coursework?: string
  description?: string
}

export interface SkillItem {
  name: string
  category?: string
  level?: string
}

export interface Project {
  name: string
  description: string
  technologies: string
  github_url?: string
  url: string
  team_size?: string
  role?: string
  start_date?: string
  end_date?: string
  screenshots?: string
  achievements?: string
}

export interface Certification {
  name: string
  issuer: string
  credential_id?: string
  date: string
  expiration_date?: string
  url: string
}

export interface License {
  name: string
  authority: string
  number?: string
  issue_date: string
  expiration_date?: string
}

export interface Award {
  name: string
  organization: string
  year: string
  description?: string
}

export interface Publication {
  title: string
  publisher: string
  date: string
  doi?: string
  url?: string
  authors?: string
}

export interface Research {
  title: string
  institution: string
  description: string
  publication?: string
}

export interface Conference {
  name: string
  role: string
  date: string
  location: string
}

export interface Volunteer {
  organization: string
  position: string
  description: string
  duration: string
}

export interface Language {
  name: string
  reading?: string
  writing?: string
  listening?: string
  speaking?: string
  fluency: string
}

export interface Interest {
  name: string
}

export interface Hobby {
  name: string
}

export interface Reference {
  name: string
  position: string
  company: string
  email?: string
  phone?: string
  relationship?: string
}

export interface Achievement {
  name: string
  date?: string
  description?: string
}

export interface Leadership {
  organization: string
  position: string
  start_date?: string
  end_date?: string
  description?: string
}

export interface Extracurricular {
  organization: string
  role: string
  description?: string
}

export interface Membership {
  organization: string
  role?: string
  date?: string
}

export interface Patent {
  title: string
  patent_number: string
  date?: string
  description?: string
  url?: string
}

export interface Training {
  name: string
  organization: string
  date?: string
  description?: string
}

export interface Workshop {
  name: string
  organization: string
  date?: string
  description?: string
}

export interface Course {
  name: string
  institution: string
  date?: string
}

export interface PersonalDetails {
  summary_type?: string
  skills_display?: string
  preferred_name: string
  professional_title: string
  current_position: string
  alt_phone: string
  address: string
  city: string
  state: string
  country: string
  postal_code: string
  nationality: string
  date_of_birth: string
  gender: string
  marital_status: string
  driving_license?: string
  visa_status?: string
  work_authorization?: string
  references_available?: boolean
}

export interface SocialLinks {
  github: string
  portfolio: string
  personal_website: string
  behance: string
  dribbble: string
  stack_overflow: string
  medium: string
  twitter: string
  facebook: string
  instagram: string
  youtube: string
  skype: string
  telegram: string
  whatsapp: string
  qr_code: string
}

export type Template = string

export interface Customization {
  font?: string
  font_size?: string
  primary_color?: string
  margins?: string
  line_spacing?: string
  icon_style?: string
  header_style?: string
  background_color?: string
  border_style?: string
  avatar_shape?: string
}

export interface ResumeData {
  full_name: string
  email: string
  phone: string
  location: string
  linkedin: string
  website: string
  summary: string
  experience: WorkExperience[]
  education: Education[]
  skills: SkillItem[]
  projects: Project[]
  certifications: Certification[]
  licenses: License[]
  awards: Award[]
  publications: Publication[]
  research: Research[]
  conferences: Conference[]
  volunteer: Volunteer[]
  internships: WorkExperience[]
  languages: Language[]
  interests: Interest[]
  hobbies: Hobby[]
  references: Reference[]
  achievements: Achievement[]
  leadership: Leadership[]
  extracurricular: Extracurricular[]
  memberships: Membership[]
  patents: Patent[]
  training: Training[]
  workshops: Workshop[]
  courses: Course[]
  template: Template
  customization?: Customization
  photo_url?: string
  personal_details?: PersonalDetails
  social_links?: SocialLinks
}

export interface Resume extends ResumeData {
  id: number
  views: number
  downloads: number
  is_archived: number
  created_at: string
  updated_at: string | null
}

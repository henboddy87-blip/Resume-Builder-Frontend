import React, { memo } from 'react'
import type { ResumeData } from '../types/resume'
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react'

interface ResumePreviewProps {
  data: ResumeData
}

const ResumePreview = memo(function ResumePreview({ data }: ResumePreviewProps) {
  const {
    full_name, email, phone, location, linkedin, website, summary,
    experience = [], education = [], skills = [], projects = [], certifications = [], licenses = [], 
    awards = [], publications = [], research = [], conferences = [], volunteer = [], internships = [],
    languages = [], interests = [], hobbies = [], references = [], 
    achievements = [], leadership = [], extracurricular = [], memberships = [], 
    patents = [], training = [], workshops = [], courses = [], template,
    photo_url, personal_details, social_links, customization = {}
  } = data

  const colors: Record<string, { primary: string, text: string }> = {
    modern: { primary: 'bg-indigo-600', text: 'text-indigo-600' },
    professional: { primary: 'bg-slate-700', text: 'text-slate-700' },
    executive: { primary: 'bg-gray-800', text: 'text-gray-800' },
    minimal: { primary: 'bg-stone-600', text: 'text-stone-600' },
    corporate: { primary: 'bg-blue-700', text: 'text-blue-700' },
    creative: { primary: 'bg-fuchsia-600', text: 'text-fuchsia-600' },
    elegant: { primary: 'bg-rose-700', text: 'text-rose-700' },
    harvard: { primary: 'bg-red-800', text: 'text-red-800' },
    oxford: { primary: 'bg-blue-900', text: 'text-blue-900' },
    stanford: { primary: 'bg-red-700', text: 'text-red-700' },
    google: { primary: 'bg-green-600', text: 'text-green-600' },
    microsoft: { primary: 'bg-sky-600', text: 'text-sky-600' },
    canva: { primary: 'bg-purple-600', text: 'text-purple-600' },
    swe: { primary: 'bg-emerald-700', text: 'text-emerald-700' },
    uiux: { primary: 'bg-pink-600', text: 'text-pink-600' },
    marketing: { primary: 'bg-orange-600', text: 'text-orange-600' },
    sales: { primary: 'bg-yellow-600', text: 'text-yellow-600' },
    finance: { primary: 'bg-emerald-800', text: 'text-emerald-800' },
    medical: { primary: 'bg-teal-700', text: 'text-teal-700' },
    teacher: { primary: 'bg-cyan-700', text: 'text-cyan-700' },
    student: { primary: 'bg-indigo-500', text: 'text-indigo-500' },
    fresher: { primary: 'bg-blue-500', text: 'text-blue-500' },
    internship: { primary: 'bg-sky-500', text: 'text-sky-500' },
    graphic: { primary: 'bg-purple-700', text: 'text-purple-700' },
    pm: { primary: 'bg-violet-700', text: 'text-violet-700' },
    project_mgr: { primary: 'bg-slate-600', text: 'text-slate-600' },
    ba: { primary: 'bg-indigo-700', text: 'text-indigo-700' },
    data_scientist: { primary: 'bg-emerald-600', text: 'text-emerald-600' },
    devops: { primary: 'bg-gray-700', text: 'text-gray-700' },
    cybersecurity: { primary: 'bg-red-700', text: 'text-red-700' },
    accountant: { primary: 'bg-green-700', text: 'text-green-700' },
    lawyer: { primary: 'bg-stone-800', text: 'text-stone-800' },
    nurse: { primary: 'bg-rose-500', text: 'text-rose-500' },
    classic: { primary: 'bg-amber-700', text: 'text-amber-700' },
  }

  const defaultTheme = colors[template] || colors.modern
  
  // Customization mapping
  const customColors: Record<string, { primary: string, text: string }> = {
    indigo: { primary: 'bg-indigo-600', text: 'text-indigo-600' },
    blue: { primary: 'bg-blue-600', text: 'text-blue-600' },
    emerald: { primary: 'bg-emerald-600', text: 'text-emerald-600' },
    rose: { primary: 'bg-rose-600', text: 'text-rose-600' },
    slate: { primary: 'bg-slate-600', text: 'text-slate-600' },
  }

  const theme = customization.primary_color 
    ? customColors[customization.primary_color] || defaultTheme
    : defaultTheme

  const {
    font = 'font-sans',
    font_size = 'text-sm',
    margins = 'p-8',
    line_spacing = 'leading-normal',
    header_style = 'uppercase tracking-wider',
    background_color = 'bg-white',
    border_style = 'border-b-2',
    avatar_shape = 'rounded-full'
  } = customization

  const allLinks = [
    { label: 'Email', value: email },
    { label: 'Phone', value: phone },
    { label: 'Alt Phone', value: personal_details?.alt_phone },
    { label: 'Location', value: location || personal_details?.city ? `${personal_details?.city}, ${personal_details?.country}` : null },
    { label: 'LinkedIn', value: linkedin },
    { label: 'Website', value: website },
    { label: 'Portfolio', value: social_links?.portfolio },
    { label: 'GitHub', value: social_links?.github },
    { label: 'Twitter', value: social_links?.twitter },
  ].filter(l => l.value)

  return (
    <div className={`w-full h-full shadow-xl overflow-y-auto text-slate-800 relative ${font} ${font_size} ${margins} ${line_spacing} ${background_color}`} style={{ minHeight: '842px' }}>
      
      {/* Header */}
      <header className={`${border_style} ${theme.text} pb-4 mb-4 flex items-start gap-6`}>
        {photo_url && (
          <img src={photo_url} alt="Profile" loading="lazy" decoding="async" className={`w-24 h-24 object-cover border-2 border-slate-200 shrink-0 ${avatar_shape}`} />
        )}
        <div className="flex-1">
          <h1 className={`text-3xl font-bold mb-1 ${header_style}`}>{full_name || 'Your Name'}</h1>
          {(personal_details?.professional_title || personal_details?.current_position) && (
            <p className="text-lg text-slate-600 font-medium mb-2">
              {personal_details?.professional_title}
              {personal_details?.professional_title && personal_details?.current_position && ' · '}
              {personal_details?.current_position}
            </p>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
            {allLinks.map((link, idx) => (
              <span key={idx} className="flex items-center gap-1">
                <span className="font-semibold text-slate-400">{link.label}:</span> {link.value}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-2 ${header_style} ${theme.text}`}>
            {personal_details?.summary_type || 'Summary'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Experience</h2>
          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <div className="flex items-center gap-3">
                    {exp.company_logo && <img src={exp.company_logo} alt={exp.company} loading="lazy" decoding="async" className="w-8 h-8 rounded object-cover border border-slate-200" />}
                    <h3 className="font-semibold text-slate-800 text-lg">{exp.position}</h3>
                  </div>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    {exp.start_date} - {exp.currently_working ? 'Present' : (exp.end_date || 'Present')}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-x-3 gap-y-1 items-baseline mb-2 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">{exp.company}</span>
                  {exp.location && <span>· {exp.location}</span>}
                  {exp.work_model && <span>· {exp.work_model}</span>}
                  {exp.employment_type && <span>· {exp.employment_type}</span>}
                  {exp.department && <span>· {exp.department}</span>}
                </div>

                <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed mb-2">
                  {exp.description}
                </div>

                {exp.achievements && (
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-slate-800">Key Achievements:</span>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{exp.achievements}</p>
                  </div>
                )}
                
                {exp.technologies && (
                  <p className="text-xs text-slate-500"><span className="font-semibold text-slate-600">Technologies:</span> {exp.technologies}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Education</h2>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800 text-lg">
                    {edu.institution} {edu.university && <span className="text-sm font-normal text-slate-500 ml-1">({edu.university})</span>}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    {edu.graduation_date || `${edu.start_date} - ${edu.end_date}`}
                  </span>
                </div>
                
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </span>
                  <div className="flex gap-3 text-xs text-slate-500">
                    {edu.gpa && <span>GPA: <span className="font-semibold text-slate-600">{edu.gpa}</span></span>}
                    {edu.country && <span>{edu.country}</span>}
                  </div>
                </div>

                {edu.honors && (
                  <p className="text-xs text-indigo-600 font-medium mb-1">{edu.honors}</p>
                )}

                {edu.description && (
                  <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed mb-1">{edu.description}</p>
                )}

                {edu.activities && (
                  <p className="text-xs text-slate-600 mt-1"><span className="font-semibold">Activities:</span> {edu.activities}</p>
                )}
                
                {edu.coursework && (
                  <p className="text-xs text-slate-600 mt-1"><span className="font-semibold">Relevant Coursework:</span> {edu.coursework}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Skills</h2>
          <div className="space-y-4">
            {Object.entries(
              skills.reduce((acc, skill) => {
                const cat = skill.category || 'Other';
                if (!acc[cat]) acc[cat] = [];
                acc[cat].push(skill);
                return acc;
              }, {} as Record<string, typeof skills>)
            ).map(([category, catSkills]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{category}</h3>
                
                {personal_details?.skills_display === 'Tags' || !personal_details?.skills_display ? (
                  <div className="flex flex-wrap gap-2">
                    {catSkills.map((skill, idx) => (
                      <span key={idx} className="text-sm text-slate-700 bg-slate-100 px-2 py-1 rounded border border-slate-200">
                        {skill.name} {skill.level && <span className="text-xs text-slate-400 ml-1">({skill.level})</span>}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {catSkills.map((skill, idx) => {
                      const levelMap: Record<string, number> = { 'Beginner': 25, 'Intermediate': 50, 'Advanced': 75, 'Expert': 100 }
                      const score = levelMap[skill.level || ''] || 50
                      
                      return (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-slate-700 font-medium">{skill.name}</span>
                          
                          {personal_details.skills_display === 'Progress Bars' && (
                            <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div className={`${theme.primary} h-full`} style={{ width: `${score}%` }} />
                            </div>
                          )}
                          
                          {personal_details.skills_display === 'Dots' && (
                            <div className="flex gap-1">
                              {[25, 50, 75, 100].map(val => (
                                <div key={val} className={`w-2 h-2 rounded-full ${score >= val ? theme.primary : 'bg-slate-200'}`} />
                              ))}
                            </div>
                          )}

                          {personal_details.skills_display === 'Stars' && (
                            <div className="flex gap-1 text-xs">
                              {[25, 50, 75, 100].map(val => (
                                <span key={val} className={score >= val ? theme.text : 'text-slate-200'}>★</span>
                              ))}
                            </div>
                          )}

                          {personal_details.skills_display === 'Percentage' && (
                            <span className="text-xs font-semibold text-slate-500">{score}%</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Projects</h2>
          <div className="space-y-4">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800 text-lg">
                    {proj.name}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    {proj.start_date && proj.end_date ? `${proj.start_date} - ${proj.end_date}` : proj.start_date || proj.end_date || ''}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-x-3 gap-y-1 items-baseline mb-2 text-sm text-slate-600">
                  {proj.role && <span className="font-medium text-slate-700">{proj.role}</span>}
                  {proj.team_size && <span>· Team: {proj.team_size}</span>}
                  {proj.github_url && <a href={proj.github_url} className="text-blue-600 hover:underline flex items-center gap-1" target="_blank" rel="noreferrer">GitHub</a>}
                  {proj.url && <a href={proj.url} className="text-blue-600 hover:underline flex items-center gap-1" target="_blank" rel="noreferrer">Live Demo</a>}
                </div>

                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed mb-2">{proj.description}</p>
                
                {proj.achievements && (
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-slate-800">Key Achievements:</span>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{proj.achievements}</p>
                  </div>
                )}

                {proj.technologies && (
                  <p className="text-xs text-slate-500"><span className="font-semibold text-slate-600">Technologies:</span> {proj.technologies}</p>
                )}
                
                {proj.screenshots && (
                  <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
                    {proj.screenshots.split(',').map((url, i) => (
                      <img key={i} src={url.trim()} alt="Screenshot" className="h-16 rounded border border-slate-200 object-cover" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Certifications</h2>
          <div className="space-y-3">
            {certifications.map((cert, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">
                    {cert.name}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    {cert.date} {cert.expiration_date && `- ${cert.expiration_date}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-3 items-baseline mb-1 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">{cert.issuer}</span>
                  {cert.credential_id && <span>· ID: {cert.credential_id}</span>}
                  {cert.url && <a href={cert.url} className="text-blue-600 hover:underline flex items-center gap-1" target="_blank" rel="noreferrer">Verify</a>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}


      {/* Licenses */}
      {licenses && licenses.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Licenses</h2>
          <div className="space-y-3">
            {licenses.map((lic, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{lic.name}</h3>
                  <span className="text-xs text-slate-500 font-medium">
                    {lic.issue_date} {lic.expiration_date && `- ${lic.expiration_date}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-3 items-baseline mb-1 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">{lic.authority}</span>
                  {lic.number && <span>· License #{lic.number}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Awards */}
      {awards && awards.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Awards & Honors</h2>
          <div className="space-y-3">
            {awards.map((award, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{award.name}</h3>
                  <span className="text-xs text-slate-500 font-medium">{award.year}</span>
                </div>
                <p className="text-sm font-medium text-slate-700">{award.organization}</p>
                {award.description && <p className="text-sm text-slate-600 mt-1">{award.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Publications */}
      {publications && publications.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Publications</h2>
          <div className="space-y-4">
            {publications.map((pub, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">
                    {pub.title}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{pub.date}</span>
                </div>
                <div className="text-sm text-slate-700 mb-1">
                  <span className="font-medium">{pub.publisher}</span>
                  {pub.authors && <span> · {pub.authors}</span>}
                </div>
                <div className="flex flex-wrap gap-x-3 text-xs text-slate-500">
                  {pub.doi && <span>DOI: {pub.doi}</span>}
                  {pub.url && <a href={pub.url} className="text-blue-600 hover:underline flex items-center gap-1" target="_blank" rel="noreferrer">Link</a>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Research */}
      {research && research.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Research</h2>
          <div className="space-y-4">
            {research.map((res, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{res.title}</h3>
                  <span className="text-sm font-medium text-slate-700">{res.institution}</span>
                </div>
                <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">{res.description}</p>
                {res.publication && (
                  <p className="text-xs text-slate-500 mt-1.5 font-medium">{res.publication}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conferences */}
      {conferences && conferences.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Conferences</h2>
          <div className="space-y-3">
            {conferences.map((conf, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{conf.name}</h3>
                  <span className="text-xs text-slate-500 font-medium">{conf.date}</span>
                </div>
                <div className="text-sm text-slate-700">
                  {conf.role && <span className="font-medium">{conf.role}</span>}
                  {conf.role && conf.location && <span> · </span>}
                  {conf.location && <span>{conf.location}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Volunteer Experience */}
      {volunteer && volunteer.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Volunteer Experience</h2>
          <div className="space-y-4">
            {volunteer.map((vol, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{vol.position}</h3>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{vol.duration}</span>
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">{vol.organization}</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{vol.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Internships */}
      {internships && internships.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Internships</h2>
          <div className="space-y-4">
            {internships.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{exp.position}</h3>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    {exp.start_date && exp.end_date ? `${exp.start_date} - ${exp.end_date}` : exp.start_date || exp.end_date || ''}
                    {exp.currently_working && !exp.end_date && ' - Present'}
                  </span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <div className="flex flex-wrap gap-x-2 text-sm text-slate-600 font-medium">
                    <span>{exp.company}</span>
                    {exp.location && <span>· {exp.location}</span>}
                  </div>
                  {exp.employment_type && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${theme.primary} bg-opacity-10 ${theme.text}`}>
                      {exp.employment_type}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed mb-2">{exp.description}</p>
                {exp.achievements && (
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-slate-800">Key Achievements:</span>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{exp.achievements}</p>
                  </div>
                )}
                {exp.technologies && (
                  <p className="text-xs text-slate-500"><span className="font-semibold text-slate-600">Technologies:</span> {exp.technologies}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Languages</h2>
          <div className="grid grid-cols-2 gap-4">
            {languages.map((lang, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{lang.name}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${theme.primary} bg-opacity-10 ${theme.text}`}>
                    {lang.fluency}
                  </span>
                </div>
                {(lang.reading || lang.writing || lang.listening || lang.speaking) && (
                  <div className="text-xs text-slate-500 flex flex-wrap gap-x-2 gap-y-1 mt-1">
                    {lang.reading && <span><span className="font-medium">R:</span> {lang.reading}</span>}
                    {lang.writing && <span><span className="font-medium">W:</span> {lang.writing}</span>}
                    {lang.listening && <span><span className="font-medium">L:</span> {lang.listening}</span>}
                    {lang.speaking && <span><span className="font-medium">S:</span> {lang.speaking}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interests & Hobbies Grid */}
      {(interests?.length > 0 || hobbies?.length > 0) && (
        <div className="grid grid-cols-2 gap-6 mb-5">
          {interests && interests.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Interests</h2>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <span key={idx} className="text-sm text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                    {interest.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {hobbies && hobbies.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Hobbies</h2>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby, idx) => (
                  <span key={idx} className="text-sm text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                    {hobby.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Achievements</h2>
          <div className="space-y-3">
            {achievements.map((achv, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{achv.name}</h3>
                  <span className="text-xs font-medium text-slate-500">{achv.date}</span>
                </div>
                <p className="text-sm text-slate-700">{achv.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Leadership Experience */}
      {leadership && leadership.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Leadership</h2>
          <div className="space-y-4">
            {leadership.map((lead, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{lead.position}</h3>
                  <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    {lead.start_date && lead.end_date ? `${lead.start_date} - ${lead.end_date}` : lead.start_date || lead.end_date || ''}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">{lead.organization}</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{lead.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Extracurricular Activities */}
      {extracurricular && extracurricular.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Extracurricular Activities</h2>
          <div className="space-y-4">
            {extracurricular.map((extr, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{extr.organization}</h3>
                  <span className="text-sm font-medium text-slate-600">{extr.role}</span>
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{extr.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Professional Memberships */}
      {memberships && memberships.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Professional Memberships</h2>
          <div className="space-y-3">
            {memberships.map((memb, idx) => (
              <div key={idx} className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-semibold text-slate-800 inline-block">{memb.organization}</h3>
                  {memb.role && <span className="text-sm text-slate-600 ml-2 border-l border-slate-300 pl-2">{memb.role}</span>}
                </div>
                <span className="text-xs text-slate-500 font-medium">{memb.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Patents */}
      {patents && patents.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Patents</h2>
          <div className="space-y-4">
            {patents.map((pat, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                    {pat.title}
                    {pat.url && (
                      <a href={pat.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-xs">Link</a>
                    )}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">{pat.date}</span>
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">{pat.patent_number}</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{pat.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Training & Workshops (Combined for conciseness) */}
      {(training?.length > 0 || workshops?.length > 0) && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Training & Workshops</h2>
          <div className="space-y-4">
            {training?.map((tr, idx) => (
              <div key={`tr-${idx}`}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{tr.name} <span className="text-xs font-normal text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded ml-2">Training</span></h3>
                  <span className="text-xs text-slate-500 font-medium">{tr.date}</span>
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">{tr.organization}</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{tr.description}</p>
              </div>
            ))}
            {workshops?.map((wk, idx) => (
              <div key={`wk-${idx}`}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800">{wk.name} <span className="text-xs font-normal text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded ml-2">Workshop</span></h3>
                  <span className="text-xs text-slate-500 font-medium">{wk.date}</span>
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">{wk.organization}</p>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{wk.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Courses */}
      {courses && courses.length > 0 && (
        <section className="mb-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>Courses</h2>
          <div className="space-y-3">
            {courses.map((course, idx) => (
              <div key={idx} className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-semibold text-slate-800 inline-block">{course.name}</h3>
                  <span className="text-sm text-slate-600 ml-2 border-l border-slate-300 pl-2">{course.institution}</span>
                </div>
                <span className="text-xs text-slate-500 font-medium">{course.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* References */}
      {personal_details?.references_available ? (
        <section className="mb-5 border-t border-slate-200 pt-5">
          <p className="text-sm italic text-center text-slate-500">References available upon request</p>
        </section>
      ) : references && references.length > 0 ? (
        <section className="mb-5 border-t border-slate-200 pt-5">
          <h2 className={`text-lg font-semibold mb-3 ${header_style} ${theme.text}`}>References</h2>
          <div className="grid grid-cols-2 gap-6">
            {references.map((ref, idx) => (
              <div key={idx}>
                <h3 className="font-semibold text-slate-800">{ref.name}</h3>
                <div className="text-sm text-slate-700 font-medium mb-1">
                  {ref.position} {ref.company && `at ${ref.company}`}
                </div>
                <div className="text-xs text-slate-500 space-y-0.5">
                  {ref.relationship && <p>Relationship: {ref.relationship}</p>}
                  {ref.email && <p>Email: {ref.email}</p>}
                  {ref.phone && <p>Phone: {ref.phone}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

    </div>
  )
})

export default ResumePreview

import { useState, useRef } from 'react'
import { FiDownload } from 'react-icons/fi'

export default function ResumeBuilder() {
  const [data, setData] = useState({
    name: '', email: '', phone: '', summary: '', address: '',
    experience: [{ title: '', company: '', years: '', desc: '' }],
    education: [{ degree: '', school: '', year: '' }],
    skills: '',
  })
  const previewRef = useRef(null)

  const u = (field, val) => setData(p => ({ ...p, [field]: val }))
  const uArr = (field, idx, key, val) => setData(p => ({ ...p, [field]: p[field].map((item, i) => i === idx ? { ...item, [key]: val } : item) }))
  const addArr = (field, template) => setData(p => ({ ...p, [field]: [...p[field], template] }))
  const remArr = (field, idx) => setData(p => ({ ...p, [field]: p[field].filter((_, i) => i !== idx) }))

  const exportPDF = async () => {
    const { default: html2canvas } = await import('html2canvas')
    const { jsPDF } = await import('jspdf')
    const canvas = await html2canvas(previewRef.current, { scale: 2, backgroundColor: '#ffffff' })
    const pdf = new jsPDF('p', 'mm', 'a4')
    const w = pdf.internal.pageSize.getWidth()
    const h = (canvas.height * w) / canvas.width
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, w, h)
    pdf.save(`${data.name || 'Resume'}.pdf`)
  }

  const inp = "w-full px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
  const label = "block text-xs text-text-muted mb-1"

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Form */}
      <div className="lg:w-1/2 space-y-4">
        <div className="bg-surface-card border border-bg rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-text mb-4">Personal Info</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><label className={label}>Full Name</label><input value={data.name} onChange={e => u('name', e.target.value)} className={inp} /></div>
            <div><label className={label}>Email</label><input value={data.email} onChange={e => u('email', e.target.value)} className={inp} /></div>
            <div><label className={label}>Phone</label><input value={data.phone} onChange={e => u('phone', e.target.value)} className={inp} /></div>
            <div className="col-span-2"><label className={label}>Address</label><input value={data.address} onChange={e => u('address', e.target.value)} className={inp} /></div>
            <div className="col-span-2"><label className={label}>Summary</label><textarea value={data.summary} onChange={e => u('summary', e.target.value)} rows={3} className={inp} /></div>
          </div>
        </div>

        <div className="bg-surface-card border border-bg rounded-2xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-text">Experience</h3>
            <button onClick={() => addArr('experience', { title: '', company: '', years: '', desc: '' })} className="text-xs px-3 py-1 rounded-lg bg-primary/20 text-primary-light cursor-pointer">+ Add</button>
          </div>
          {data.experience.map((exp, i) => (
            <div key={i} className="bg-surface rounded-xl p-3 mb-3 relative">
              {data.experience.length > 1 && <button onClick={() => remArr('experience', i)} className="absolute top-2 right-2 text-xs text-danger cursor-pointer">×</button>}
              <div className="grid grid-cols-2 gap-2">
                <div><label className={label}>Title</label><input value={exp.title} onChange={e => uArr('experience', i, 'title', e.target.value)} className={inp} /></div>
                <div><label className={label}>Company</label><input value={exp.company} onChange={e => uArr('experience', i, 'company', e.target.value)} className={inp} /></div>
                <div><label className={label}>Years</label><input value={exp.years} onChange={e => uArr('experience', i, 'years', e.target.value)} className={inp} placeholder="2020-2023" /></div>
                <div><label className={label}>Description</label><input value={exp.desc} onChange={e => uArr('experience', i, 'desc', e.target.value)} className={inp} /></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-card border border-bg rounded-2xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-text">Education</h3>
            <button onClick={() => addArr('education', { degree: '', school: '', year: '' })} className="text-xs px-3 py-1 rounded-lg bg-primary/20 text-primary-light cursor-pointer">+ Add</button>
          </div>
          {data.education.map((edu, i) => (
            <div key={i} className="bg-surface rounded-xl p-3 mb-3 relative">
              {data.education.length > 1 && <button onClick={() => remArr('education', i)} className="absolute top-2 right-2 text-xs text-danger cursor-pointer">×</button>}
              <div className="grid grid-cols-3 gap-2">
                <div><label className={label}>Degree</label><input value={edu.degree} onChange={e => uArr('education', i, 'degree', e.target.value)} className={inp} /></div>
                <div><label className={label}>School</label><input value={edu.school} onChange={e => uArr('education', i, 'school', e.target.value)} className={inp} /></div>
                <div><label className={label}>Year</label><input value={edu.year} onChange={e => uArr('education', i, 'year', e.target.value)} className={inp} /></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-card border border-bg rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-text mb-3">Skills</h3>
          <textarea value={data.skills} onChange={e => u('skills', e.target.value)} rows={2} placeholder="Comma separated skills" className={inp} />
        </div>

        <button onClick={exportPDF} className="w-full py-3 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg hover:shadow-primary/30 transition flex items-center justify-center gap-2">
          <FiDownload /> Export as PDF
        </button>
      </div>

      {/* Preview */}
      <div className="lg:w-1/2">
        <div className="sticky top-20">
          <div ref={previewRef} className="bg-white text-gray-900 rounded-2xl p-8 shadow-2xl" style={{ fontFamily: 'Georgia, serif', minHeight: 600 }}>
            <div className="border-b-2 border-gray-800 pb-4 mb-4">
              <h1 className="text-2xl font-bold text-gray-900">{data.name || 'Your Name'}</h1>
              <p className="text-sm text-gray-600">{[data.email, data.phone, data.address].filter(Boolean).join(' • ')}</p>
            </div>
            {data.summary && <div className="mb-4"><h2 className="text-sm font-bold uppercase text-gray-700 border-b border-gray-300 mb-2">Summary</h2><p className="text-sm text-gray-700">{data.summary}</p></div>}
            {data.experience.some(e => e.title) && (
              <div className="mb-4">
                <h2 className="text-sm font-bold uppercase text-gray-700 border-b border-gray-300 mb-2">Experience</h2>
                {data.experience.filter(e => e.title).map((e, i) => (
                  <div key={i} className="mb-2"><div className="flex justify-between"><span className="font-semibold text-sm">{e.title}</span><span className="text-xs text-gray-500">{e.years}</span></div><div className="text-sm text-gray-600">{e.company}</div>{e.desc && <p className="text-xs text-gray-500 mt-1">{e.desc}</p>}</div>
                ))}
              </div>
            )}
            {data.education.some(e => e.degree) && (
              <div className="mb-4">
                <h2 className="text-sm font-bold uppercase text-gray-700 border-b border-gray-300 mb-2">Education</h2>
                {data.education.filter(e => e.degree).map((e, i) => (
                  <div key={i} className="mb-1"><div className="flex justify-between"><span className="font-semibold text-sm">{e.degree}</span><span className="text-xs text-gray-500">{e.year}</span></div><div className="text-sm text-gray-600">{e.school}</div></div>
                ))}
              </div>
            )}
            {data.skills && (
              <div><h2 className="text-sm font-bold uppercase text-gray-700 border-b border-gray-300 mb-2">Skills</h2><div className="flex flex-wrap gap-1">{data.skills.split(',').map((s, i) => <span key={i} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-700">{s.trim()}</span>)}</div></div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

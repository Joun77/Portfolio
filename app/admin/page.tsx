'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
  Plus, Save, Trash2, Upload, ArrowLeft, Loader2, Lock, Unlock, Check
} from 'lucide-react'
import type { Degree } from '@/lib/education-data'
import type { Role, Badge } from '@/lib/experience-data'
import type { Project, Category } from '@/lib/portfolio-data'

export default function AdminPage() {
  // Passcode State (For basic client-side access control, passcode = "admin")
  const [passcode, setPasscode] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [authError, setAuthError] = useState('')

  // Active Management Tab
  const [activeTab, setActiveTab] = useState<'education' | 'experience' | 'portfolio'>('portfolio')

  // Loaders
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })

  // Data States
  const [educationList, setEducationList] = useState<Degree[]>([])
  const [experienceList, setExperienceList] = useState<Role[]>([])
  const [portfolioList, setPortfolioList] = useState<Project[]>([])

  // Authorization Check
  useEffect(() => {
    const authStatus = sessionStorage.getItem('portfolio_admin_auth')
    if (authStatus === 'true') {
      setIsAuthorized(true)
      fetchData()
    } else {
      setLoading(false)
    }
  }, [])

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault()
    if (passcode === 'admin') {
      sessionStorage.setItem('portfolio_admin_auth', 'true')
      setIsAuthorized(true)
      fetchData()
    } else {
      setAuthError('Incorrect passcode. Try "admin".')
    }
  }

  // Fetch all CMS data from API routes
  const fetchData = async () => {
    setLoading(true)
    try {
      const [eduRes, expRes, portRes] = await Promise.all([
        fetch('/api/admin/education'),
        fetch('/api/admin/experience'),
        fetch('/api/admin/portfolio')
      ])

      const eduData = await eduRes.json()
      const expData = await expRes.json()
      const portData = await portRes.json()

      setEducationList(eduData.degrees || [])
      setExperienceList(expData.roles || [])
      setPortfolioList(portData.projects || [])
    } catch (error) {
      console.error('Failed to load CMS data:', error)
      showNotification('Failed to fetch data from local API', 'error')
    } finally {
      setLoading(false)
    }
  }

  const showNotification = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 4000)
  }

  // Save changes back to file storage via POST APIs
  const handleSave = async () => {
    setSaving(true)
    try {
      let endpoint = ''
      let payload: unknown = []

      if (activeTab === 'education') {
        endpoint = '/api/admin/education'
        payload = educationList
      } else if (activeTab === 'experience') {
        endpoint = '/api/admin/experience'
        payload = experienceList
      } else if (activeTab === 'portfolio') {
        endpoint = '/api/admin/portfolio'
        payload = portfolioList
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: payload })
      })

      if (res.ok) {
        showNotification('Changes saved successfully and files updated!', 'success')
      } else {
        const err = await res.json()
        showNotification(err.error || 'Failed to save changes', 'error')
      }
    } catch (error) {
      console.error(error)
      showNotification('Server communication error', 'error')
    } finally {
      setSaving(false)
    }
  }

  // Add Item template helpers
  const addEducation = () => {
    const newEdu: Degree = {
      icon: 'GraduationCap',
      field: 'New Degree Field',
      institution: 'Institution name',
      focus: 'Focus area',
      description: 'Degree details...'
    }
    setEducationList([...educationList, newEdu])
  }

  const addExperience = () => {
    const newExp: Role = {
      badge: 'Full-time',
      title: 'New Position',
      org: 'Company / Organization',
      date: 'Start Date — End Date',
      points: ['Support operations and deliver value.']
    }
    setExperienceList([...experienceList, newExp])
  }

  const addPortfolio = () => {
    const newProject: Project = {
      title: 'New Project',
      description: 'Short description of your project and what it does.',
      category: 'Coding / Programming',
      tags: ['React', 'Next.js'],
      images: []
    }
    setPortfolioList([...portfolioList, newProject])
  }

  // Image upload triggers local API write to public folder
  const handleImageUpload = async (projectIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const formData = new FormData()
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i])
    }

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      })

      if (res.ok) {
        const data = await res.json()
        const updated = [...portfolioList]
        const currentImages = updated[projectIdx].images || []
        updated[projectIdx].images = [...currentImages, ...data.urls]
        setPortfolioList(updated)
        showNotification('Images uploaded and links updated!', 'success')
      } else {
        showNotification('Failed to upload images', 'error')
      }
    } catch (err) {
      console.error(err)
      showNotification('Error during upload operation', 'error')
    } finally {
      setUploading(false)
    }
  }

  const removeProjectImage = (projectIdx: number, imageIdx: number) => {
    const updated = [...portfolioList]
    if (updated[projectIdx].images) {
      updated[projectIdx].images.splice(imageIdx, 1)
      setPortfolioList(updated)
    }
  }

  const handleLogoUpload = async (
    type: 'education' | 'experience',
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const formData = new FormData()
    formData.append('files', files[0])

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      })

      if (res.ok) {
        const data = await res.json()
        const logoUrl = data.urls[0]

        if (type === 'education') {
          const updated = [...educationList]
          updated[index].logo = logoUrl
          setEducationList(updated)
        } else {
          const updated = [...experienceList]
          updated[index].logo = logoUrl
          setExperienceList(updated)
        }
        showNotification('Logo uploaded successfully!', 'success')
      } else {
        showNotification('Failed to upload logo', 'error')
      }
    } catch (err) {
      console.error(err)
      showNotification('Error during upload operation', 'error')
    } finally {
      setUploading(false)
    }
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-background flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="w-full max-w-md border border-border rounded-2xl bg-card p-8 shadow-xl">
            <div className="flex justify-center mb-6">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-muted border border-border">
                <Lock className="size-6 text-foreground" />
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-center text-foreground">Admin Access</h1>
            <p className="text-sm text-muted-foreground text-center mt-2 mb-8">
              Enter your passcode to manage the portfolio content dynamically.
            </p>
            <form onSubmit={handleAuthorize} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="passcode" className="text-sm font-medium text-foreground">Passcode</label>
                <input
                  id="passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (e.g. admin)"
                  className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-foreground"
                  required
                />
              </div>
              {authError && <p className="text-xs text-destructive">{authError}</p>}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 transition-opacity cursor-pointer"
              >
                Unlock CMS
              </button>
            </form>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2">
              <ArrowLeft className="size-3.5" /> Back to Website
            </Link>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground flex items-center gap-3">
              CMS Dashboard <Unlock className="size-5 text-muted-foreground" />
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sessionStorage.removeItem('portfolio_admin_auth')
                setIsAuthorized(false)
              }}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
            >
              Lock Panel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save All Changes
            </button>
          </div>
        </div>

        {/* Notifications */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border text-sm flex items-center gap-3 ${
            message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600' : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}>
            <Check className="size-4 shrink-0" />
            {message.text}
          </div>
        )}

        {/* CMS Tabs */}
        <div className="flex border-b border-border mb-8 overflow-x-auto gap-2">
          {(['portfolio', 'experience', 'education'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 text-sm font-medium border-b-2 capitalize transition-colors cursor-pointer ${
                activeTab === tab ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-muted-foreground gap-3">
            <Loader2 className="size-6 animate-spin text-foreground" /> Loading CMS Content...
          </div>
        ) : (
          <div className="space-y-6">
            {/* PORTFOLIO TAB */}
            {activeTab === 'portfolio' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">Projects ({portfolioList.length})</h2>
                  <button
                    onClick={addPortfolio}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted cursor-pointer"
                  >
                    <Plus className="size-3.5" /> Add Project
                  </button>
                </div>

                <div className="space-y-6">
                  {portfolioList.map((project, pIdx) => (
                    <div key={pIdx} className="border border-border rounded-xl p-6 bg-card space-y-4">
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <span className="text-sm font-semibold text-muted-foreground">Project #{pIdx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = [...portfolioList]
                            updated.splice(pIdx, 1)
                            setPortfolioList(updated)
                          }}
                          className="text-destructive hover:text-destructive/80 p-1.5 rounded hover:bg-destructive/10 cursor-pointer"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Project Title</label>
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => {
                              const updated = [...portfolioList]
                              updated[pIdx].title = e.target.value
                              setPortfolioList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Category</label>
                          <select
                            value={project.category}
                            onChange={(e) => {
                              const updated = [...portfolioList]
                              updated[pIdx].category = e.target.value as Category
                              setPortfolioList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          >
                            <option value="Coding / Programming">Coding / Programming</option>
                            <option value="Graphic Design">Graphic Design</option>
                            <option value="Video Editing">Video Editing</option>
                            <option value="Others">Others</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Description</label>
                        <textarea
                          rows={3}
                          value={project.description}
                          onChange={(e) => {
                            const updated = [...portfolioList]
                            updated[pIdx].description = e.target.value
                            setPortfolioList(updated)
                          }}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground resize-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Video Link (Optional — Google Drive, YouTube, Vimeo)</label>
                        <input
                          type="text"
                          value={project.videoUrl || ''}
                          onChange={(e) => {
                            const updated = [...portfolioList]
                            updated[pIdx].videoUrl = e.target.value
                            setPortfolioList(updated)
                          }}
                          placeholder="e.g. https://drive.google.com/... or https://www.youtube.com/watch?v=..."
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Tags (comma-separated)</label>
                        <input
                          type="text"
                          value={project.tags.join(', ')}
                          onChange={(e) => {
                            const updated = [...portfolioList]
                            updated[pIdx].tags = e.target.value.split(',').map((t) => t.trim())
                            setPortfolioList(updated)
                          }}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                        />
                      </div>

                      {/* Photo / Image Manager */}
                      <div className="space-y-3">
                        <label className="text-xs font-medium text-muted-foreground block">Project Screenshots / Images</label>
                        <div className="flex flex-wrap gap-3">
                          {project.images?.map((imgUrl, imgIdx) => (
                            <div key={imgIdx} className="relative size-20 rounded-lg overflow-hidden border border-border group bg-muted">
                              <img src={imgUrl} alt="Preview" className="h-full w-full object-cover" />
                              <button
                                onClick={() => removeProjectImage(pIdx, imgIdx)}
                                className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity text-white"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                          ))}

                          <label className="size-20 flex flex-col items-center justify-center rounded-lg border border-dashed border-border hover:bg-muted cursor-pointer transition-colors relative">
                            {uploading ? (
                              <Loader2 className="size-4 animate-spin text-muted-foreground" />
                            ) : (
                              <>
                                <Upload className="size-4 text-muted-foreground mb-1" />
                                <span className="text-[10px] text-muted-foreground">Upload</span>
                              </>
                            )}
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleImageUpload(pIdx, e)}
                              className="hidden"
                              disabled={uploading}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EXPERIENCE TAB */}
            {activeTab === 'experience' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">Experiences ({experienceList.length})</h2>
                  <button
                    onClick={addExperience}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted cursor-pointer"
                  >
                    <Plus className="size-3.5" /> Add Experience
                  </button>
                </div>

                <div className="space-y-6">
                  {experienceList.map((exp, eIdx) => (
                    <div key={eIdx} className="border border-border rounded-xl p-6 bg-card space-y-4">
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <span className="text-sm font-semibold text-muted-foreground">Role #{eIdx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = [...experienceList]
                            updated.splice(eIdx, 1)
                            setExperienceList(updated)
                          }}
                          className="text-destructive hover:text-destructive/80 p-1.5 rounded hover:bg-destructive/10 cursor-pointer"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Job Title</label>
                          <input
                            type="text"
                            value={exp.title}
                            onChange={(e) => {
                              const updated = [...experienceList]
                              updated[eIdx].title = e.target.value
                              setExperienceList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Company / Organization</label>
                          <input
                            type="text"
                            value={exp.org}
                            onChange={(e) => {
                              const updated = [...experienceList]
                              updated[eIdx].org = e.target.value
                              setExperienceList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Job Type</label>
                          <select
                            value={exp.badge}
                            onChange={(e) => {
                              const updated = [...experienceList]
                              updated[eIdx].badge = e.target.value as Badge
                              setExperienceList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Volunteering">Volunteering</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Company Logo</label>
                        <div className="flex items-center gap-4">
                          {exp.logo ? (
                            <div className="relative size-12 rounded-lg overflow-hidden border border-border bg-muted shrink-0">
                              <img src={exp.logo} alt="Company Logo" className="h-full w-full object-cover" />
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = [...experienceList]
                                  delete updated[eIdx].logo
                                  setExperienceList(updated)
                                }}
                                className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 hover:opacity-100 transition-opacity text-white text-[10px] cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <div className="size-12 rounded-lg border border-dashed border-border flex items-center justify-center text-[10px] text-muted-foreground shrink-0">
                              No Logo
                            </div>
                          )}
                          <label className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-muted cursor-pointer">
                            <Upload className="size-3.5" />
                            Upload Logo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleLogoUpload('experience', eIdx, e)}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Time Period (e.g. 2023 — Present)</label>
                        <input
                          type="text"
                          value={exp.date}
                          onChange={(e) => {
                            const updated = [...experienceList]
                            updated[eIdx].date = e.target.value
                            setExperienceList(updated)
                          }}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Job Descriptions (One bullet point per line)</label>
                        <textarea
                          rows={4}
                          value={exp.points.join('\n')}
                          onChange={(e) => {
                            const updated = [...experienceList]
                            updated[eIdx].points = e.target.value.split('\n')
                            setExperienceList(updated)
                          }}
                          placeholder="Bullet point 1&#10;Bullet point 2"
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EDUCATION TAB */}
            {activeTab === 'education' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">Degrees ({educationList.length})</h2>
                  <button
                    onClick={addEducation}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted cursor-pointer"
                  >
                    <Plus className="size-3.5" /> Add Education
                  </button>
                </div>

                <div className="space-y-6">
                  {educationList.map((edu, eduIdx) => (
                    <div key={eduIdx} className="border border-border rounded-xl p-6 bg-card space-y-4">
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <span className="text-sm font-semibold text-muted-foreground">Degree #{eduIdx + 1}</span>
                        <button
                          onClick={() => {
                            const updated = [...educationList]
                            updated.splice(eduIdx, 1)
                            setEducationList(updated)
                          }}
                          className="text-destructive hover:text-destructive/80 p-1.5 rounded hover:bg-destructive/10 cursor-pointer"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Degree Name</label>
                          <input
                            type="text"
                            value={edu.field}
                            onChange={(e) => {
                              const updated = [...educationList]
                              updated[eduIdx].field = e.target.value
                              setEducationList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Institution</label>
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => {
                              const updated = [...educationList]
                              updated[eduIdx].institution = e.target.value
                              setEducationList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Focus Discipline</label>
                          <input
                            type="text"
                            value={edu.focus}
                            onChange={(e) => {
                              const updated = [...educationList]
                              updated[eduIdx].focus = e.target.value
                              setEducationList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium text-muted-foreground">Icon Symbol</label>
                          <select
                            value={edu.icon}
                            onChange={(e) => {
                              const updated = [...educationList]
                              updated[eduIdx].icon = e.target.value as 'GraduationCap' | 'Languages'
                              setEducationList(updated)
                            }}
                            className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
                          >
                            <option value="GraduationCap">Graduation Cap</option>
                            <option value="Languages">Languages / Globe</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Institution Logo</label>
                        <div className="flex items-center gap-4">
                          {edu.logo ? (
                            <div className="relative size-12 rounded-full overflow-hidden border border-border bg-muted shrink-0">
                              <img src={edu.logo} alt="School Logo" className="h-full w-full object-cover" />
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = [...educationList]
                                  delete updated[eduIdx].logo
                                  setEducationList(updated)
                                }}
                                className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 hover:opacity-100 transition-opacity text-white text-[10px] cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <div className="size-12 rounded-full border border-dashed border-border flex items-center justify-center text-[10px] text-muted-foreground shrink-0">
                              No Logo
                            </div>
                          )}
                          <label className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-muted cursor-pointer">
                            <Upload className="size-3.5" />
                            Upload Logo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleLogoUpload('education', eduIdx, e)}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-muted-foreground">Details Description</label>
                        <textarea
                          rows={3}
                          value={edu.description}
                          onChange={(e) => {
                            const updated = [...educationList]
                            updated[eduIdx].description = e.target.value
                            setEducationList(updated)
                          }}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

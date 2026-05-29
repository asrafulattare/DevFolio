import { useState, useEffect } from 'react'
import { Data } from '../types/Data'
import './AdminPanel.css'

interface AdminPanelProps {
  onBack: () => void
}

function AdminPanel({ onBack }: AdminPanelProps) {
  const [data, setData] = useState<Data | null>(null)
  const [activeTab, setActiveTab] = useState<string>('basic')
  const [saveStatus, setSaveStatus] = useState<string>('')

  useEffect(() => {
    fetch('/data/data.json')
      .then(response => response.json())
      .then((fetchedData: Data) => setData(fetchedData))
      .catch(error => console.error('Error loading data:', error))
  }, [])

  const handleSave = () => {
    if (!data) return
    
    // In a real application, this would send data to a backend server
    // For now, we'll download the JSON file
    const blob = new Blob([JSON.stringify(data, null, 4)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'data.json'
    link.click()
    URL.revokeObjectURL(url)
    
    setSaveStatus('Data exported successfully! Download the file and replace web/data/data.json')
    setTimeout(() => setSaveStatus(''), 5000)
  }

  const updateField = (section: string, field: string, value: any) => {
    if (!data) return
    setData({
      ...data,
      [section]: {
        ...(data as any)[section],
        [field]: value
      }
    })
  }

  const updateArrayItem = (section: string, index: number, field: string, value: any) => {
    if (!data) return
    const updatedArray = [...(data as any)[section]]
    updatedArray[index] = { ...updatedArray[index], [field]: value }
    setData({
      ...data,
      [section]: updatedArray
    })
  }

  const addArrayItem = (section: string, newItem: any) => {
    if (!data) return
    setData({
      ...data,
      [section]: [...(data as any)[section], newItem]
    })
  }

  const removeArrayItem = (section: string, index: number) => {
    if (!data) return
    setData({
      ...data,
      [section]: (data as any)[section].filter((_: any, i: number) => i !== index)
    })
  }

  if (!data) {
    return <div>Loading...</div>
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'socials', label: 'Social Links' },
    { id: 'about', label: 'About Me' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <button onClick={onBack} className="btn-back">← Back to Website</button>
      </div>

      <div className="admin-content">
        <div className="admin-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-form">
          {saveStatus && <div className="save-status">{saveStatus}</div>}

          {activeTab === 'basic' && (
            <div className="form-section">
              <h2>Basic Information</h2>
              <div className="form-group">
                <label>First Name:</label>
                <input
                  type="text"
                  value={data.basic.firstName}
                  onChange={(e) => updateField('basic', 'firstName', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Last Name:</label>
                <input
                  type="text"
                  value={data.basic.lastName}
                  onChange={(e) => updateField('basic', 'lastName', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Age:</label>
                <input
                  type="number"
                  value={data.basic.age}
                  onChange={(e) => updateField('basic', 'age', parseInt(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  value={data.basic.email}
                  onChange={(e) => updateField('basic', 'email', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Phone:</label>
                <input
                  type="text"
                  value={data.basic.phone}
                  onChange={(e) => updateField('basic', 'phone', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Address:</label>
                <input
                  type="text"
                  value={data.basic.address}
                  onChange={(e) => updateField('basic', 'address', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Resume URL:</label>
                <input
                  type="url"
                  value={data.basic.resume}
                  onChange={(e) => updateField('basic', 'resume', e.target.value)}
                />
              </div>
            </div>
          )}

          {activeTab === 'socials' && (
            <div className="form-section">
              <h2>Social Links</h2>
              {data.socials.map((social, index) => (
                <div key={index} className="form-item">
                  <div className="form-group">
                    <label>Icon Class:</label>
                    <input
                      type="text"
                      value={social.icon}
                      onChange={(e) => updateArrayItem('socials', index, 'icon', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>URL:</label>
                    <input
                      type="url"
                      value={social.url}
                      onChange={(e) => updateArrayItem('socials', index, 'url', e.target.value)}
                    />
                  </div>
                  <button onClick={() => removeArrayItem('socials', index)} className="btn-remove">Remove</button>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('socials', { icon: 'fa-brands fa-github', url: 'https://github.com' })}
                className="btn-add"
              >
                + Add Social Link
              </button>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="form-section">
              <h2>About Me</h2>
              <div className="form-group">
                <label>Heading:</label>
                <textarea
                  value={data.about.heading}
                  onChange={(e) => updateField('about', 'heading', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={data.about.description}
                  onChange={(e) => updateField('about', 'description', e.target.value)}
                  rows={5}
                />
              </div>
              <div className="form-group">
                <label>Technologies (comma-separated):</label>
                <input
                  type="text"
                  value={data.about.tech.join(', ')}
                  onChange={(e) => updateField('about', 'tech', e.target.value.split(',').map(t => t.trim()))}
                />
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="form-section">
              <h2>Services</h2>
              {data.services.map((service, index) => (
                <div key={index} className="form-item">
                  <div className="form-group">
                    <label>Icon Path:</label>
                    <input
                      type="text"
                      value={service.icon}
                      onChange={(e) => updateArrayItem('services', index, 'icon', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Title:</label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => updateArrayItem('services', index, 'title', e.target.value)}
                    />
                  </div>
                  <button onClick={() => removeArrayItem('services', index)} className="btn-remove">Remove</button>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('services', { icon: 'images/services/default.png', title: 'New Service' })}
                className="btn-add"
              >
                + Add Service
              </button>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="form-section">
              <h2>Projects</h2>
              {data.projects.map((project, index) => (
                <div key={index} className="form-item">
                  <div className="form-group">
                    <label>Banner Image:</label>
                    <input
                      type="text"
                      value={project.banner}
                      onChange={(e) => updateArrayItem('projects', index, 'banner', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Icon:</label>
                    <input
                      type="text"
                      value={project.icon}
                      onChange={(e) => updateArrayItem('projects', index, 'icon', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Title:</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => updateArrayItem('projects', index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Description:</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => updateArrayItem('projects', index, 'description', e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="form-group">
                    <label>Link:</label>
                    <input
                      type="url"
                      value={project.link}
                      onChange={(e) => updateArrayItem('projects', index, 'link', e.target.value)}
                    />
                  </div>
                  <button onClick={() => removeArrayItem('projects', index)} className="btn-remove">Remove</button>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('projects', { banner: 'images/projects/default.png', icon: 'images/projects/default.png', title: 'New Project', description: 'Description', link: 'https://example.com' })}
                className="btn-add"
              >
                + Add Project
              </button>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="form-section">
              <h2>Contact Information</h2>
              {data.contact.map((contact, index) => (
                <div key={index} className="form-item">
                  <div className="form-group">
                    <label>Icon Class:</label>
                    <input
                      type="text"
                      value={contact.icon}
                      onChange={(e) => updateArrayItem('contact', index, 'icon', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Title:</label>
                    <input
                      type="text"
                      value={contact.title}
                      onChange={(e) => updateArrayItem('contact', index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Description:</label>
                    <input
                      type="text"
                      value={contact.description}
                      onChange={(e) => updateArrayItem('contact', index, 'description', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Action URL:</label>
                    <input
                      type="url"
                      value={contact.action}
                      onChange={(e) => updateArrayItem('contact', index, 'action', e.target.value)}
                    />
                  </div>
                  <button onClick={() => removeArrayItem('contact', index)} className="btn-remove">Remove</button>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('contact', { icon: 'fa-solid fa-link', title: 'New Contact', description: 'Description', action: 'https://example.com' })}
                className="btn-add"
              >
                + Add Contact
              </button>
            </div>
          )}

          <div className="form-actions">
            <button onClick={handleSave} className="btn-save">Save & Export Data</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel

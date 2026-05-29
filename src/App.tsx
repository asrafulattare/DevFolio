import { useEffect, useState } from 'react'
import NavBar from './components/NavBar'
import BasicInfoSection from './sections/BasicInfoSection'
import AboutMeSection from './sections/AboutMeSection'
import ServicesSection from './sections/ServicesSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import AdminPanel from './pages/AdminPanel'
import { Data } from './types/Data'
import './App.css'

function App() {
  const [data, setData] = useState<Data | null>(null)
  const [showAdmin, setShowAdmin] = useState(false)

  useEffect(() => {
    fetch('/data/data.json')
      .then(response => response.json())
      .then((data: Data) => setData(data))
      .catch(error => console.error('Error loading data:', error))
  }, [])

  // Check URL hash for admin panel
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setShowAdmin(true)
      } else {
        setShowAdmin(false)
      }
    }
    
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  if (!data) {
    return <div>Loading...</div>
  }

  if (showAdmin) {
    return <AdminPanel onBack={() => {
      window.location.hash = ''
      setShowAdmin(false)
    }} />
  }

  return (
    <div className="home-body">
      <NavBar onOpenAdmin={() => {
        window.location.hash = '#admin'
        setShowAdmin(true)
      }} />
      <BasicInfoSection basic={data.basic} socials={data.socials} />
      <AboutMeSection about={data.about} basic={data.basic} />
      <ServicesSection services={data.services} />
      <ProjectsSection projects={data.projects} />
      <ContactSection contacts={data.contact} />
      <Footer />
    </div>
  )
}

export default App
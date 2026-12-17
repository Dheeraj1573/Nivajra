import { useEffect } from 'react'
import { About } from '../sections/About'
import { CareerDevelopment } from '../sections/CareerDevelopment'
import { Collaboration } from '../sections/Collaboration'
import { Contact } from '../sections/Contact'
import { DepartmentMapping } from '../sections/DepartmentMapping'
import { Domains } from '../sections/Domains'
import { FacultyAndWorkshops } from '../sections/FacultyAndWorkshops'
import { Hero } from '../sections/Hero'
import { Internships } from '../sections/Internships'
import { Programmes } from '../sections/Programmes'
import { StudentJourney } from '../sections/StudentJourney'
import { WhyNivajra } from '../sections/WhyNivajra'

export function HomePage({ onOpenEnquiry }) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <Hero onOpenEnquiry={onOpenEnquiry} />
      <About />
      <Programmes />
      <Domains />
      <Internships />
      <StudentJourney />
      <FacultyAndWorkshops />
      <CareerDevelopment />
      <DepartmentMapping />
      <Collaboration />
      <WhyNivajra />
      <Contact />
    </main>
  )
}

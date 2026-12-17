import { useState } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'
import { departments } from '../data/siteData'

export function DepartmentMapping() {
  const [activeDepartment, setActiveDepartment] = useState(0)
  const department = departments[activeDepartment]

  return (
    <section className="section departments-section" id="departments">
      <div className="container">
        <SectionHeading
          eyebrow="Learning for every discipline"
          title={<>Find a programme that<br />fits <em>your department.</em></>}
          copy="Explore starting points designed around the strengths and interests of different academic backgrounds."
        />
        <div className="department-layout">
          <div className="department-tabs" role="tablist" aria-label="Academic departments">
            {departments.map((item, index) => (
              <button
                type="button"
                role="tab"
                id={`department-tab-${index}`}
                aria-selected={activeDepartment === index}
                aria-controls="department-panel"
                key={item.name}
                onClick={() => setActiveDepartment(index)}
              >
                <span>0{index + 1}</span>{item.name}<ArrowIcon />
              </button>
            ))}
          </div>
          <div className="department-panel" id="department-panel" role="tabpanel" aria-labelledby={`department-tab-${activeDepartment}`}>
            <span className="panel-label">POSSIBLE LEARNING PATHWAYS</span>
            <h3>{department.name}</h3>
            <p>Build from what you already know, then explore a direction that excites you.</p>
            <div className="department-options">{department.options.map((option) => <span key={option}>{option}</span>)}</div>
            <a className="text-link" href="#contact">Ask about your pathway <ArrowIcon /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

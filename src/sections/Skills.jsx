import Section from '../components/Section'
import { technicalSkills, softSkills } from '../data/defaultData'
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="cols">
        <div><h3>Technical</h3><ul className="chips">{technicalSkills.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div><h3>Soft skills</h3><ul className="chips">{softSkills.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div>
    </Section>
  )
}

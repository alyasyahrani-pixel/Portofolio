import Section from '../components/Section'
import Timeline from '../components/Timeline'
export default function Experience({ data }) {
  return (
    <Section id="experience" title="Experience & Education">
      <div className="cols">
        <div><h3>Pengalaman kerja</h3><Timeline items={data.experience} /></div>
        <div><h3>Pendidikan</h3><Timeline items={data.education} /></div>
      </div>
    </Section>
  )
}

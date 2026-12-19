import Section from '../components/Section'
export default function About({ data }) {
  return (
    <Section id="about" title="About me">
      <div className="prose">{data.about.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>
    </Section>
  )
}

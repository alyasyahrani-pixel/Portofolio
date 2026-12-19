import Section from '../components/Section'
import { values } from '../data/defaultData'
export default function Values() {
  return (
    <Section id="values" title="Journey & values">
      <p className="prose">Saya percaya setiap pengalaman, baik di pekerjaan maupun di perkuliahan, adalah bagian dari proses mengembangkan diri.</p>
      <dl className="values">
        {values.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
      </dl>
    </Section>
  )
}

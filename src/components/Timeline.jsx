export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.id}>
          <h4>{i.title}</h4>
          <p className="muted">{i.org} · {i.period}</p>
          <p>{i.desc}</p>
        </li>
      ))}
    </ol>
  )
}

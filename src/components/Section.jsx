import useReveal from '../hooks/useReveal'
export default function Section({ id, title, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} className={'section ' + className}>
      <div ref={ref} className="wrap reveal">
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </section>
  )
}

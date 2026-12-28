import useReveal from '../hooks/useReveal'
export default function Section({ id, title, children }) {
  const [ref, shown] = useReveal()
  return (
    <section id={id} ref={ref} className={`wrap ${shown ? 'shown' : ''}`}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function BenefitCard({ title, description, index }) {
  return (
    <article className="benefit">
      <span
        aria-hidden="true"
        className={`benefit-rule benefit-rule-${index + 1}`}
      />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default BenefitCard

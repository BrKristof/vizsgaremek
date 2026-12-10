import BenefitCard from './BenefitCard'

const benefits = [
  {
    title: 'Ellenőrzött tanárok',
    description:
      'Minden tanárprofilt jóváhagyunk, mielőtt órát hirdethet.',
  },
  {
    title: 'Fix 60 perces órák',
    description: 'Az ár mindig egy teljes órára szól, rejtett díj nélkül.',
  },
  {
    title: 'Rugalmas lemondás',
    description:
      '24 órával az óra előtt még teljes visszatérítés jár.',
  },
]

function PromoPanel() {
  return (
    <aside className="promo-panel" aria-label="A Tutorly előnyei">
      <p className="promo-badge">
        <span aria-hidden="true" />
        Online magánórák, 60 percben
      </p>

      <h2 className="promo-heading">
        Tanulj a saját
        <br />
        <span>tempódban.</span>
      </h2>

      <div className="benefits">
        {benefits.map((benefit, index) => (
          <BenefitCard
            description={benefit.description}
            index={index}
            key={benefit.title}
            title={benefit.title}
          />
        ))}
      </div>
    </aside>
  )
}

export default PromoPanel

function CampaignGrid({ cards }) {
  return (
    <section className="shell campaign-grid" id="campaigns">
      {cards.map((card, index) => (
        <article className="campaign-card" key={card.title}>
          <p className="eyebrow">{card.eyebrow}</p>
          <h3>{card.title}</h3>
          <p>{card.copy}</p>
          <a href={card.href}>0{index + 1}. {card.cta}</a>
        </article>
      ))}
    </section>
  );
}

export default CampaignGrid;

import SectionTitle from "./SectionTitle";

function StoryPanel({ stories }) {
  return (
    <section className="shell section-block story-layout" id="stories">
      <div>
        <SectionTitle
          eyebrow="Store Experience"
          title="Landing-page storytelling with commerce built in"
          copy="This layout mirrors the high-impact editorial feel of premium sports retail sites while staying reusable for your own products, campaigns, and categories."
        />

        <div className="story-highlight">
          <p className="eyebrow">UI Direction</p>
          <h3>Wide cinematic sections, strong type, layered cards, and fast scan points.</h3>
          <p>
            The interface is intentionally built to feel bold and modern, with animated surfaces,
            dark-to-warm gradients, and a modular grid that can scale into a full catalog.
          </p>
        </div>
      </div>

      <div className="story-cards">
        {stories.map((story) => (
          <article className="story-card" key={story.title}>
            <p className="eyebrow">{story.tag}</p>
            <h3>{story.title}</h3>
            <p>{story.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StoryPanel;

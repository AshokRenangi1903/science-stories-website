import SectionHeading from "../components/SectionHeading";

export default function VideoSection() {
  return (
    <section className="section section-cream" id="video">
      <div className="container">
        <SectionHeading
          eyebrow="DISCOVER SCIENCE STORIES"
          title={
            <>
              See the <em>experience</em> for yourself
            </>
          }
          text="Take a closer look at the Science Stories™ app, explore its features and discover how you can navigate scientific eras, browse subjects, follow discovery roadmaps and personalise your learning experience."
        />

        <div className="video-container">
          <iframe
            src="https://www.youtube.com/embed/bBdEPbgliEU"
            title="Discover Science Stories"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

import TextDesign from "../components/TextDesign";

const About = () => {
    return (
      <div className="p-3">
        <h2 className="text-xl font-bold pb-1 sm:pb-3">
          About
        </h2>
        <p className="pb-3 leading-relaxed sm:leading-7 overflow-hidden text-sm">
            I specialize in <TextDesign variant="skill">React and modern web tooling</TextDesign> to
            build <TextDesign variant="role">clean, fast web apps</TextDesign> for brands,
            startups, and local businesses. I recently graduated with a degree in <TextDesign variant="achievement">Bachelor of Science in
            Computer Science</TextDesign>, and since then I've been turning what I learned in school into <TextDesign variant="achievement">real, shipped projects</TextDesign>.
        </p>

        <p className="pb-3 leading-relaxed sm:leading-7 overflow-hidden text-sm">
            I also build <TextDesign variant="skill">n8n and AI automations</TextDesign> that take
            repetitive work off a business owner's hands: <TextDesign variant="role">lead capture, follow-ups and hiring pipelines</TextDesign> that
            report straight to their phone on Telegram.
        </p>

        <p className="pb-3 leading-relaxed sm:leading-7 overflow-hidden text-sm">
            These days my focus is <TextDesign variant="role">AI automation for businesses</TextDesign>,
            backed by <TextDesign variant="skill">AI engineering</TextDesign>: LLM-powered tools and agents
            built on a solid full-stack foundation.
        </p>
      </div>
    )
}

export default About;

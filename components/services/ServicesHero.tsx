import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ServicesHero() {
  return (
    <section className="pt-10 md:pt-16">
      <Container>
        <SectionHeader
          as="h1"
          eyebrow="Services"
          title="Need someone to make the project move?"
          description="I work with teams that need stronger project leadership, technical coordination, or a battle-tested execution partner. No corporate hand-waving, just ruthless clarity and institutional velocity."
        />
      </Container>
    </section>
  );
}

import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function BlogHero() {
  return (
    <section className="pt-10 md:pt-16">
      <Container>
        <SectionHeader
          as="h1"
          title="Things I talk about on the internet."
          description="Unfiltered writing, practical frameworks, and commentary on technical project management, building ventures, education, and figuring things out in the age of AI."
        />
      </Container>
    </section>
  );
}

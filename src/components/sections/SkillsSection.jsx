import { SKILL_GROUPS } from "../../data/profile";
import {
  Badge,
  Card,
  Container,
  Reveal,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from "../ui";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-section-sm md:py-section-lg bg-linear-to-tr from-light-surface via-light-surface-container-lowest to-light-secondary-container/25"
    >
      <Container className="flex flex-col gap-gutter-xl">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Core languages, frameworks & tools."
          />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;

            return (
              <StaggerItem key={group.id} className="h-full">
                <Card className="h-full flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    {Icon && (
                      <Icon
                        className="w-5 h-5 text-light-primary shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {group.title}
                    </h3>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                    {group.skills.map((skill) => (
                      <Badge key={skill} variant="code">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

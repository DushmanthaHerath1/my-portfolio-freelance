import { COURSEWORK, EDUCATION } from "../../data/profile";
import {
  Badge,
  Card,
  Container,
  Reveal,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from "../ui";

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-section-sm md:py-section-lg bg-linear-to-b from-light-surface-container-low via-light-surface-container/60 to-light-surface border-t border-light-outline-variant"
    >
      <Container className="flex flex-col gap-gutter-xl">
        {/* Upper: Heading + Relevant Coursework */}
        <Reveal className="flex flex-col gap-gutter-md">
          <SectionHeader
            eyebrow="Academic Foundation"
            title="Education & academic foundation."
          />

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <h3 className="font-title text-title-md text-light-on-surface">
              Relevant Coursework
            </h3>
            <div className="flex flex-wrap gap-gutter-sm">
              {COURSEWORK.map((course) => (
                <Badge key={course} variant="outlined">
                  {course}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Lower: 3 Education Cards */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {EDUCATION.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <Card className="h-full flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-code text-code-md text-light-primary tabular-nums">
                    {item.period}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {item.degree}
                  </h3>
                  <p className="font-label text-label-lg text-light-on-surface-variant">
                    {item.institution}
                  </p>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

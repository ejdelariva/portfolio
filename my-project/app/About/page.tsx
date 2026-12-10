import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// Render skills with styled spans because the Badge component is unavailable.

const skills = [
  "JavaScript / TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Node.js & Express",
  "MySQL & PostgreSQL",
  "Git & GitHub",
  "REST APIs & GraphQL",
  "Shadcn UI",
];

export default function About() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">About Me</h1>
        <p className="text-muted-foreground mt-1">
          A bit about my background, passion, and technical skillset.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I'm a BSIT student and aspiring web developer building clean,
            responsive apps with React and Next.js. Outside of coding, I enjoy
            gaming, sports, and cooking.
          </p>
          <p>
            I'm driven to turn ideas into practical, user-friendly solutions,
            especially responsive interfaces and full-stack web projects.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skills & Technologies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span className="inline-flex items-center rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
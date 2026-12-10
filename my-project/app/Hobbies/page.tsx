import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Gamepad2, Trophy, Code2, Music, BookOpen } from "lucide-react";

const hobbies = [
  {
    title: "Cooking & Baking",
    icon: Utensils,
    description: "Experimenting with new recipes, baking, and preparing home-cooked meals.",
  },
  {
    title: "MOBA Gaming",
    icon: Gamepad2,
    description: "Competitive team player in strategic MOBAs like Mobile Legends.",
  },
  {
    title: "Sports & Athletics",
    icon: Trophy,
    description: "Playing basketball and staying active through weekend games and regular sports training.",
  },
  {
    title: "Coding Side Projects",
    icon: Code2,
    description: "Building fun web applications and solving programming challenges between classes.",
  },
  {
    title: "Music & Podcasts",
    icon: Music,
    description: "Listening to tech podcasts and discovering new playlists while studying.",
  },
  {
    title: "Continuous Learning",
    icon: BookOpen,
    description: "Reading up on modern software tools, design trends, and self-improvement books.",
  },
];

export default function Hobbies() {
  return (
    <section className="space-y-8 max-w-4xl mx-auto py-8 px-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hobbies &amp; Interests</h1>
        <p className="text-muted-foreground mt-1">
          What I enjoy doing outside of coding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hobbies.map((hobby) => {
          const Icon = hobby.icon;
          return (
            <Card
              key={hobby.title}
              className="hover:shadow-md hover:border-primary/40 transition-all"
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{hobby.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {hobby.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
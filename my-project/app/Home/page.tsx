import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-2xl w-full text-center space-y-6">
        {/* Badge / Intro */}
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Personal Portfolio
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Welcome, I&apos;m [Pangalan Mo]
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Your next great idea starts here. Explore my background, education,
          hobbies, and feel free to reach out.
        </p>

        {/* Quick Links papunta sa ibang folders mo */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/About"
            className="px-5 py-2.5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
          >
            About Me
          </Link>
          <Link
            href="/Education"
            className="px-5 py-2.5 rounded-md border text-sm font-medium hover:bg-muted transition"
          >
            Education
          </Link>
          <Link
            href="/Hobbies"
            className="px-5 py-2.5 rounded-md border text-sm font-medium hover:bg-muted transition"
          >
            Hobbies
          </Link>
          <Link
            href="/Contact"
            className="px-5 py-2.5 rounded-md border text-sm font-medium hover:bg-muted transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome
        </h1>
        <p className="mt-4 text-muted-foreground">
          Your next great idea starts here.
        </p>
      </div>
    </main>
  );
}

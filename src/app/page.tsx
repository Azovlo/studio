import { ProjectPlanner } from '@/components/project-planner';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
          Планировщик Проектов
        </h1>
        <p className="mt-3 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Превратите свои идеи в подробные Markdown-планы с помощью ИИ.
        </p>
      </header>
      <ProjectPlanner />
    </main>
  );
}

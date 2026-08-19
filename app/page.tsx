import { EventLoopVisualizer } from '@/presentation/components/EventLoopVisualizer';

export default function HomePage() {
  return (
    <main className="page-container">
      <header className="hero">
        <p className="eyebrow">Web Programming Project</p>

        <h1>
          Product Search &amp; Event Loop
        </h1>

        <p className="hero-description">
          An interactive demonstration of the browser Event Loop,
          Tasks, Microtasks, and Interaction to Next Paint.
        </p>
      </header>

      <EventLoopVisualizer />
    </main>
  );
}
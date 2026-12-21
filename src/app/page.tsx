import Header from "./header/Header";
import Hero from "./hero/Hero";

export default function Home() {
  return (
    <article className="relative bg-canvas">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="sticky top-0 h-lvh bg-[url(/home-texture.png)] bg-cover bg-center bg-no-repeat" />
      </div>
      <div className="relative flow-root">
        <Header />
        <Hero />
      </div>
    </article>
  );
}

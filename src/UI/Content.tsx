import Aside from "../components/Aside";
import Search from "../components/Search";
import WeatherContent from "../components/WeatherContent";

export default function Content() {
  return (
    <>
      <h1 className="mt-8 text-center text-5xl font-light tracking-wide lg:text-6xl">
        How's the sky looking today?
      </h1>
      <Search />
      <main className="mt-8 flex h-auto grow justify-center gap-4 max-lg:flex-col max-lg:items-center">
        <WeatherContent />
        <Aside />
      </main>
    </>
  );
}

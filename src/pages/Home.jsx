import { CardList } from "../components/CardList";

export const Home = () => {
  return (
    <main className="flex max-h-screen flex-col items-center justify-center p-a bg-black text-blue-950">
      <div className="bg-amber-400 mx-auto w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-8 mt-5">
          React 19 - TEORIA
        </h1>
        <CardList />
      </div>
    </main>
  );
};

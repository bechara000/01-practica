import { CardProducto } from "./components/CardProducto";
import { Contador } from "./components/Contador";
import { HolaMundo } from "./components/HolaMundo";
import { MyRoutes } from "./routers/route";

function App() {
  const frutas = ["manzana", "banana", "peras"];
  const verduras = ["remolacha", "berenjena"];
  const productos = [
    {
      nombre: "laptop",
      precio: 100,
      destacado: true,
    },
    {
      nombre: "monitor",
      precio: 50,
      destacado: false,
    },
    {
      nombre: "teclado",
      precio: 10,
      destacado: false,
    },
  ];
  return (
    <div className="bg-black h-screen text-white">
      <MyRoutes />
      <HolaMundo />
      <Contador />
      {frutas.map((item, index) => {
        return (
          <div key={index} className="text-white">
            {item}
          </div>
        );
      })}
      {verduras.map((verdu, indice) => (
        <div key={indice} className="text-indigo-600">
          {verdu}
        </div>
      ))}
      <span>Productos</span>
      <section className="flex flex-col gap-4">
        {" "}
        {productos.map((item, index) => (
          <CardProducto key={index} item={item} />
        ))}
      </section>
    </div>
  );
}

export default App;

import { Icon } from "@iconify-icon/react";
import { Link } from "react-router-dom";

export const CardList = () => {
  const temasTeorias = [
    {
      title: "useeffect",
      to: "/useeffect",
    },
    {
      title: "imagenes",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      {temasTeorias.map((i, index) => (
        <Link
          to={i.to}
          key={index}
          className="group w-full bg-[#151515] p-5 rounded-xl border-3 border-amber-200 flex justify-between hover:border-amber-700"
        >
          <h2 className="font-medium text-lg text-gray-400">{i.title}</h2>
          <Icon
            className="group-hover:text-amber-700"
            icon="iconamoon:arrow-right-2-bold"
            width="24"
            height="24"
          />
        </Link>
      ))}
    </div>
  );
};

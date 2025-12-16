import { Icon } from "@iconify-icon/react";

export const CardList = () => {
  const temasTeorias = [
    {
      title: "useeffect",
    },
    {
      title: "imagenes",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      {temasTeorias.map((i, index) => (
        <div
          key={index}
          className="w-full bg-[#151515] p-5 rounded-2xl border border-amber-200 flex justify-between"
        >
          <h2 className="font-medium text-lg text-gray-400">{i.title}</h2>
          <Icon icon="iconamoon:arrow-right-2-bold" width="24" height="24" />
        </div>
      ))}
    </div>
  );
};

import { RoomType } from "@/components/shared/types/RoomTypes";
import { RoomSlider } from "./RoomSlider";

export const RoomSection = ({ room }: { room: RoomType }) => {
  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col sm:flex-row h-full gap-3 sm:gap-[60px]">
        <h2 className="font-unbounded text-4xl text-graphite font-extralight">
          {room.name.toLocaleUpperCase()}
        </h2>

        <div className="self-stretch w-px bg-gray-custom" />

        <div>
          <h3 className="font-unbounded text-2xl text-graphite">
            {room.productName}
          </h3>
          <h4 className="font-manrope text-xl text-graphite font-extralight">
            {room.description}
          </h4>
        </div>
      </div>

      <div className="w-full">
        <RoomSlider images={(room.images ?? []).map((i) => i.image)} />
      </div>
    </section>
  );
};

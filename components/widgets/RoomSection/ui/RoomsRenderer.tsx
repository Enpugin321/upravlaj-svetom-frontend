import { RoomType } from "@/components/shared/types/RoomTypes";
import { RoomSection } from "./RoomSection";

interface RoomsRenderProps {
  rooms: RoomType[];
}

export const RoomsRender = ({ rooms }: RoomsRenderProps) => {
  return (
    <section className="flex flex-col gap-4">
      {rooms.map((room) => (
        <RoomSection key={room.id} room={room} />
      ))}
    </section>
  );
};

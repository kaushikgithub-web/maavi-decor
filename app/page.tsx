import { Hero } from '@/components/hero/Hero';
import { Dehleez } from '@/components/sections/dehleez/Dehleez';
import { SixRooms } from '@/components/sections/six-rooms/SixRooms';
import { WhereDoYouBegin } from '@/components/sections/rooms/WhereDoYouBegin';
import { RoomEdits } from '@/components/sections/room-edits/RoomEdits';
import { SevenWaysToLive } from '@/components/sections/styles/SevenWaysToLive';

export default function HomePage() {
  return (
    <main id="main">
      {/* ACT I — ARRIVAL */}
      <Hero />
      <Dehleez />
      <SixRooms />

      {/* ACT II — INSPIRATION */}
      <WhereDoYouBegin />
      <RoomEdits />
      <SevenWaysToLive />

      {/* Scroll runway — replaced as each section lands. */}
      <div aria-hidden className="h-[60vh] w-full bg-pine" />
    </main>
  );
}

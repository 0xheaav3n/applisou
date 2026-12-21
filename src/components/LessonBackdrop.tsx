import { WorldScene } from "@/components/WorldScene";

/** A faint view of the current step, fading up from the bottom of the lesson screen. */
export function LessonBackdrop({ worldId }: { worldId: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 mx-auto h-[46vh] max-w-[560px] md:max-w-[680px] overflow-hidden opacity-[0.2] [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
    >
      <WorldScene worldId={worldId} className="absolute inset-x-0 bottom-0 block h-full w-full" />
    </div>
  );
}

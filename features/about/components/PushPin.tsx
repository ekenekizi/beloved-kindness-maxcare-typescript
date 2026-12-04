export default function PushPin({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-5 left-1/2 z-10 size-7 -translate-x-1/2"
    >
      <span className="absolute top-2 left-2 h-6 w-7 rotate-[-35deg] rounded-full bg-black/25 blur-[3px]" />
      <span
        className="absolute top-1 left-0 size-6 rounded-full"
        style={{
          background: `linear-gradient(135deg, #ffffff90, ${color} 45%, #00000065)`,
          boxShadow: "0 2px 3px #00000030",
        }}
      />
      <span
        className="absolute top-0 left-1 size-5 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 25%, #ffffffb0, ${color} 48%, #00000070 100%)`,
          boxShadow: "inset 0 1px 2px #ffffff80, 2px 3px 3px #00000030",
        }}
      />
    </span>
  );
}

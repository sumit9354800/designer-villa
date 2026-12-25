export function Count({n}: {n: number}) {
  if (!n) return null;
  return (
    <span className="absolute -right-2 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ruby px-1 text-[11px] font-semibold leading-none text-ivory tabular-nums">
      {n > 9 ? '9+' : n}
    </span>
  );
}

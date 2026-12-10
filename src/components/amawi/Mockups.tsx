import seller from "@/assets/live-seller.jpg";
import { Heart, ShoppingBag, Eye, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";

export function AstalaMockup() {
  const comments = [
    ["Aline", "Is it hand-woven in Huye?"],
    ["Eric", "Can you show the inside? 👀"],
    ["Grace", "Ordered two! 🙌"],
  ];
  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      <div className="rounded-[2.6rem] border-[10px] border-foreground bg-foreground shadow-2xl">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2rem]">
          <img src={seller} alt="Product visual: a seller presenting a woven basket live on Astala" width={768} height={1344} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-transparent to-foreground/80" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 pt-6 text-background">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full border-2 border-sun bg-deep text-center text-xs font-bold leading-7">IM</div>
              <div className="text-xs leading-tight"><p className="font-semibold">Ineza Crafts</p><p className="opacity-80">Kigali</p></div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex items-center gap-1 rounded-md bg-destructive px-2 py-0.5 text-[10px] font-bold"><span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-background" />LIVE</span>
              <span className="flex items-center gap-1 rounded-md bg-foreground/50 px-2 py-0.5 text-[10px]"><Eye className="h-3 w-3" />1.2k</span>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 space-y-2 p-3 text-background">
            {comments.map(([n, c]) => (
              <p key={n} className="w-fit max-w-[85%] rounded-xl bg-foreground/45 px-2.5 py-1.5 text-[11px] backdrop-blur-sm"><b className="text-sun">{n}</b> {c}</p>
            ))}
            <div className="flex items-center gap-2 rounded-2xl bg-background p-2 text-foreground">
              <div className="h-10 w-10 shrink-0 rounded-lg bg-sun-soft text-center text-lg leading-10">🧺</div>
              <div className="min-w-0 flex-1 text-[11px] leading-tight"><p className="truncate font-semibold">Agaseke basket · Large</p><p className="text-muted-foreground">RWF 25,000 · 6 left</p></div>
              <button type="button" tabIndex={-1} aria-hidden className="flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground"><ShoppingBag className="h-3 w-3" />Buy</button>
            </div>
          </div>
          <Heart className="absolute bottom-40 right-3 h-6 w-6 fill-sun text-sun animate-float-soft" />
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">Illustrative product visual</p>
    </div>
  );
}

export function IkayiMockup() {
  const people = [
    ["Jean Claude", "Lunch money", "+ 15,000", true],
    ["Mama Keza", "Market supplies", "− 40,000", false],
    ["Patrick", "Bus fare, Musanze", "+ 5,000", true],
    ["Divine", "Shared rent", "− 60,000", false],
  ] as const;
  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      <div className="rounded-[2.6rem] border-[10px] border-foreground bg-foreground shadow-2xl">
        <div className="aspect-[9/19] overflow-hidden rounded-[2rem] bg-secondary p-4 pt-7 text-foreground">
          <p className="text-[11px] text-muted-foreground">Muraho, Didier</p>
          <p className="font-serif text-2xl">Ikayi Yange</p>
          <div className="mt-3 rounded-2xl bg-deep p-4 text-deep-foreground">
            <p className="text-[10px] uppercase tracking-widest opacity-70">Net balance</p>
            <p className="font-serif text-3xl">+ 20,000 <span className="text-sm">RWF</span></p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-xl bg-background/10 p-2"><ArrowDownLeft className="h-3 w-3 text-sun" /><p className="opacity-70">Owed to you</p><p className="font-semibold">120,000</p></div>
              <div className="rounded-xl bg-background/10 p-2"><ArrowUpRight className="h-3 w-3 text-sun" /><p className="opacity-70">You owe</p><p className="font-semibold">100,000</p></div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between"><p className="text-xs font-semibold">People</p><span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun"><Plus className="h-3.5 w-3.5" /></span></div>
          <ul className="mt-2 space-y-2">
            {people.map(([n, note, amt, pos]) => (
              <li key={n} className="flex items-center gap-2 rounded-xl bg-background p-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun-soft text-[11px] font-bold">{n[0]}</span>
                <div className="min-w-0 flex-1 text-[11px] leading-tight"><p className="font-semibold">{n}</p><p className="truncate text-muted-foreground">{note}</p></div>
                <span className={`text-[11px] font-semibold ${pos ? "text-primary" : "text-destructive"}`}>{amt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-semibold">Recent payment</p>
          <div className="mt-1 rounded-xl border border-dashed border-primary/40 bg-background p-2.5 text-[11px]"><b>Patrick</b> repaid 5,000 RWF · <span className="text-muted-foreground">Today</span></div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">Illustrative product visual</p>
    </div>
  );
}

import { useSearchParams } from "react-router-dom";
import { DefaultLayout } from "~/features/app/layouts/DefaultLayout";
import { HomeView } from "~/features/guest/views/main/HomeView";
import {
  Accent,
  HomeSurfacePrototype,
  Surface,
} from "~/features/guest/views/main/homeSurfacePrototype/HomeSurfacePrototype";
import { PrototypeSwitcher } from "~/components/prototypeSwitcher/PrototypeSwitcher";

// PROTOTYPE ONLY (dev builds): "?variant=" switches the home page between
// today's page and the surface x accent variants for ticket #19.
type Variant = {
  key: string;
  name: string;
  surface?: Surface;
  accent?: Accent;
  heroBleed?: boolean;
  closingBleed?: boolean;
};
const variants: Variant[] = [
  { key: "today", name: "current home page" },
  // round 3: photo Hero + solid non-white bands, no page photo behind them
  { key: "dark-bands", name: "photo Hero · solid navy/blue bands, no page photo · red", surface: "dark", accent: "red", heroBleed: true },
  { key: "dark-bands-bookend", name: "photo Hero + photo closing · solid navy/blue bands · red", surface: "dark", accent: "red", heroBleed: true, closingBleed: true },
  // round 2: owner's direction = photo-red body + solid-red Hero
  { key: "mix-red", name: "photo Hero · floating navy boxes · red", surface: "photo", accent: "red", heroBleed: true },
  { key: "mix-red-bands", name: "photo Hero · full-width translucent bands · red", surface: "bands", accent: "red", heroBleed: true },
  { key: "mix-red-bookend", name: "photo Hero + photo closing · floating boxes · red", surface: "photo", accent: "red", heroBleed: true, closingBleed: true },
  // round 1
  { key: "photo-orange", name: "photo background · accent A orange", surface: "photo", accent: "orange" },
  { key: "photo-red", name: "photo background · accent C red", surface: "photo", accent: "red" },
  { key: "solid-orange", name: "solid sections · accent A orange", surface: "solid", accent: "orange", heroBleed: true },
  { key: "solid-red", name: "solid sections · accent C red", surface: "solid", accent: "red", heroBleed: true },
];

export function Home() {
  const [params] = useSearchParams();
  const key = import.meta.env.DEV ? params.get("variant") ?? "today" : "today";
  const v = variants.find((x) => x.key === key) ?? variants[0];

  return (
    <DefaultLayout
      background={
        v.surface === "solid"
          ? { type: "color", value: "#ffffff" }
          : v.surface === "dark"
            ? { type: "color", value: "#203248" }
            : undefined
      }
    >
      {v.surface && v.accent ? (
        <HomeSurfacePrototype
          surface={v.surface}
          accent={v.accent}
          heroBleed={!!v.heroBleed}
          closingBleed={!!v.closingBleed}
        />
      ) : (
        <HomeView />
      )}
      {import.meta.env.DEV && <PrototypeSwitcher variants={variants} current={v.key} />}
    </DefaultLayout>
  );
}

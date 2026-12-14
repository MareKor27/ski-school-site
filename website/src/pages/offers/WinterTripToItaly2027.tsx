import { DefaultLayout } from "~/features/app/layouts/DefaultLayout";

import { WinterTripToItaly2027View } from "~/features/guest/views/offers/WinterTripToItaly2027View";

export function WinterTripToItaly2027() {
  return (
    <DefaultLayout background={{ type: "color", value: "var(--main-color-2)" }}>
      <WinterTripToItaly2027View />
    </DefaultLayout>
  );
}

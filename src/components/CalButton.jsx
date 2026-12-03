"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalButton() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });

      cal("floatingButton", {
        calLink: "jitesh-singh-lnr2hv/30min",
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
        buttonPosition: "bottom-right",
      });

      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return null;
}

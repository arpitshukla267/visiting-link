"use client";

import React from "react";
import { CrmPage } from "@/views/CrmPage";
import { useAppNavigation } from "@/hooks/useAppNavigation";

export default function CrmClient() {
  const nav = useAppNavigation();

  return (
    <CrmPage
      onNavigateContact={(serviceName?: string, category?: string) =>
        nav.navigateToContact(serviceName, category)
      }
    />
  );
}

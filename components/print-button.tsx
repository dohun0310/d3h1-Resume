"use client";

import { Button } from "@dohun0310/components/button";

export default function PrintButton() {
  return (
    <Button type="button" onClick={() => window.print()} className="h-auto rounded-lg shadow-lg bg-gray-900 text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-ring dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100">
      PDF 저장
    </Button>
  );
}

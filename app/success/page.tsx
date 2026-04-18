import { Suspense } from "react";

import { SuccessContent } from "./SuccessContent";

// useSearchParams() in SuccessContent needs a Suspense boundary.
export default function SuccessPage() {
  return (
    <main className="flex-1 px-4 py-10 sm:py-16">
      <Suspense fallback={null}>
        <SuccessContent />
      </Suspense>
    </main>
  );
}

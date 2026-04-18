import { FormWizard } from "@/features/form/FormWizard";

// Application wizard (client): form state, persistence, AI helper live under FormWizard.
export default function ApplyPage() {
  return (
    <main className="flex-1 px-4 py-8 sm:py-12">
      <FormWizard />
    </main>
  );
}

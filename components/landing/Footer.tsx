export function Footer() {
  return (
    <footer className="border-t border-plum/10 bg-cream/50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-sm text-plum/60 md:flex-row md:px-8 md:text-left">
        <p>
          © 2026 The Ready Mama Kit. All rights reserved.
        </p>
        <p className="max-w-md">
          Educational resource aligned with WHO maternal health guidance—not a
          substitute for professional medical care.
        </p>
      </div>
    </footer>
  );
}
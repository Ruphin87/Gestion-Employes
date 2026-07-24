export default function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface-container-lowest py-4 px-6 flex flex-col sm:flex-row gap-3 justify-between items-center">
      <div className="flex items-center gap-4">
        <span className="font-label-md text-label-md font-bold text-secondary">PeoplePulse</span>
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          © 2024 PeoplePulse HRM. All rights reserved.
        </p>
      </div>
      <div className="flex gap-6">
        <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-colors" href="#">
          Privacy Policy
        </a>
        <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-colors" href="#">
          Terms of Service
        </a>
        <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-colors" href="#">
          Support
        </a>
      </div>
    </footer>
  );
}

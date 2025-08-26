export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            If you like this, blame{" "}
            <span className="text-blue-400 font-semibold">Shanmukh Kolli</span>; 
            else blame your internet.
          </p>
          <div className="mt-2 flex items-center justify-center gap-4 text-xs text-gray-500">
            <span>Built with 💻 and 🐛</span>
            <span>•</span>
            <span>React + TypeScript + Tailwind</span>
            <span>•</span>
            <span>99% bug-free (the other 1% is a feature)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

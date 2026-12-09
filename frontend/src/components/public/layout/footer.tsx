export default function Footer() {
  return (
    <footer className="public-footer">
      <div className="container flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#7390fa] text-xs font-extrabold text-[#0a0b12]">
            AG
          </span>
          <span className="font-bold text-[#e9ebf4]">Alex Gustilo</span>
        </a>

        <p className="text-xs text-[#8c92a8]">
          © {new Date().getFullYear()} Alex Gustilo. All rights reserved.
        </p>

        <a
          href="https://github.com/alexgustilo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#8c92a8] transition hover:text-[#7390fa]"
        >
          GitHub ↗
        </a>
      </div>
    </footer>
  );
}

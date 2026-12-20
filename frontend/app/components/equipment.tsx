export function Equipment() {
  return (
    <ul aria-label="Equipment" className="equipment mt-3 flex justify-center gap-[3cqw] md:mt-[1.65cqw] md:gap-[2.2cqw]">
      <li>
        <svg viewBox="0 0 32 32" role="img" aria-label="Laptop">
          <path d="M8 5h21v16H8z" />
          <path className="cutout" d="M9 6h19v14H9z" />
          <path opacity=".25" d="M10 7h17v12H10z" />
          <path opacity=".25" d="M10 7h13v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-2z" />
          <path d="M8 21h21v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H1v-2h1v-1h1v-1h1v-1h1v-1h3z" />
          <path className="cutout" d="M9 22h17v1H9zM7 24h17v1H7zM11 26h6v1h-6z" />
          <path opacity=".55" d="M1 28h22v1H1zm23-1h2v-1h3v-1h2v1h-1v1h-3v1h-3z" />
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 32 32" role="img" aria-label="Game controller">
          <path d="M6 6h6v1h8V6h6v1h2v2h1v3h1v5h1v8h-1v2h-5v-1h-2v-2h-2v-2h-2v-1h-6v1h-2v2H9v2H7v1H2v-2H1v-8h1v-5h1V9h1V7h2z" />
          <path className="cutout" d="M8 10h3v3h3v3h-3v3H8v-3H5v-3h3zM22 10h2v2h-2zm-3 3h2v2h-2zm6 0h2v2h-2zm-3 3h2v2h-2z" />
          <path className="cutout" opacity=".5" d="M14 9h4v2h-4zM3 19h1v5h3v1H3zm25 0h1v6h-4v-1h3z" />
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 32 32" role="img" aria-label="Headphones">
          <path d="M11 3h10v1h3v2h2v2h2v3h1v4h1v10h-2V15h-1v-4h-2V9h-2V7h-3V6h-8v1H9v2H7v2H5v4H4v10H2V15h1v-4h1V8h2V6h2V4h3z" />
          <path className="cutout" opacity=".5" d="M11 4h10v1H11zM8 5h3v1H8zm13 0h3v1h-3z" />
          <path d="M6 16h4v1h1v12h-1v1H6v-1H4v-2H2v-2H1v-5h1v-2h2v-1h2zm16 0h4v1h2v1h2v2h1v5h-1v2h-2v2h-2v1h-4v-1h-1V17h1z" />
          <path className="cutout" opacity=".65" d="M4 19h2v9H4zm3-2h2v12H7zm16 0h2v12h-2zm3 2h2v9h-2z" />
        </svg>
      </li>
    </ul>
  );
}

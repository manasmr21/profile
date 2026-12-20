export function PixelCorners() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <span className="pixel-corner -top-px -left-px" />
      <span className="pixel-corner -top-px -right-px rotate-90" />
      <span className="pixel-corner -right-px -bottom-px rotate-180" />
      <span className="pixel-corner -bottom-px -left-px -rotate-90" />
    </div>
  );
}

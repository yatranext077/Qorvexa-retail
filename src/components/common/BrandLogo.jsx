export function BrandLogo({ size = 46, className = "" }) {
  return (
    <img
      src="/images/qorvexa-logo.png"
      alt="QORVEXA Logo"
      width={size}
      height={size}
      className={className}
      decoding="async"
    />
  );
}

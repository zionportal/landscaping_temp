interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-11 w-auto" }: LogoProps) {
  return <img src="/greenstone-logo.svg" alt="GreenStone Landscaping" className={className} />;
}

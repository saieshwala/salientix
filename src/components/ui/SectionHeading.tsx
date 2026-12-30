export function SectionHeading({
  id,
  title,
  children,
  dark = false,
  className = "",
}: {
  id: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className={`text-[2rem] sm:text-4xl lg:text-5xl ${dark ? "text-mist" : ""}`}>
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-lg md:text-xl md:leading-relaxed ${dark ? "text-haze" : "text-slate"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

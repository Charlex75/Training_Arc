
export default function Contenedor({
  children,
  className = "",
}) {
  return (
    <div className={`mx-auto max-w-6xl px-margen ${className}`}>
      {children}
    </div>
  );
}

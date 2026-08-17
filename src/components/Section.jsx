function Section({ children, className = "" }) {
  return (
    <section className={`border-t border-white/10 ${className}`}>
      {children}
    </section>
  );
}

export default Section;

function SectionTitle({ title, line }) {
  return (
    <h2 className="text-4xl font-bold text-primary relative">
      {title}
      <span
        className={`absolute left-0 ${
          line ? line : "-bottom-1.5 w-42 "
        } h-0.5 bg-secondary rounded-lg`}
      ></span>
    </h2>
  );
}

export default SectionTitle;

function ContactField({name}) {
  return (
    <div>
      <label htmlFor={name} className="block mb-1 font-medium">
        {name}
      </label>
      <input
        type="text"
        id={name}
        name={name}
        required
        className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-none"
      />
    </div>
  );
}

export default ContactField;

export default function FindDoctorSearch({ search, onSearch }) {
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="doctor-search">Find a doctor by specialty or name</label>
      <input
        id="doctor-search"
        type="search"
        placeholder="e.g. Cardiologist, Dr. Hassan..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
    </form>
  );
}

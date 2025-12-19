const Navbar = () => {
  return (
    <nav className="bg-[#F5EFE6] border-b border-[#C8B6A6]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#5A3E2B]">
          Liviya.
        </h1>

        <div className="space-x-6 font-medium text-[#6B4F3A]">
          <a href="#home" className="hover:text-[#8B5E3C]">Home</a>
          <a href="#projects" className="hover:text-[#8B5E3C]">Projects</a>
          <a href="#contact" className="hover:text-[#8B5E3C]">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

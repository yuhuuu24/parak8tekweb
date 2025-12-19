const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#FBF7F2] py-20"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#5A3E2B]">
          Let’s Connect
        </h2>

        <p className="mt-4 text-[#6B4F3A]">
          Jangan ragu untuk menghubungi saya melalui media sosial di bawah ini.
        </p>

        <div className="mt-8">
          <a
            href="https://instagram.com/liviya24"
            target="_blank"
            className="inline-block bg-[#8B5E3C] text-white px-8 py-3 rounded-full hover:bg-[#73492F]"
          >
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

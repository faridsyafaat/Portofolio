'use client';

export default function CareerSection() {
  return (
    <section id='Career' className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          WORK EXPERIENCE
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          Profesional Career
        </h1>

        {/* Career */}
        <div className="w-full rounded-xl border border-gray-200 p-6 grid grid-cols-[215px_1fr_2fr] gap-6 items-center">

  {/* KIRI – Gradient box */}
  <div
    className="w-[215px] h-[215px] rounded-xl flex items-center justify-center text-white text-xl font-semibold"
    style={{
      background: 'linear-gradient(to right, #9747FF, #1179FC)',
    }}
  >
    2021 – 2024
  </div>

  {/* TENGAH – Job & Icon */}
  <div className="flex flex-col gap-3">
    <h2 className="text-xl font-bold text-black">Frontend Developer</h2>
    <div className="flex items-center gap-2">
      <img src="/icon/slack.png" width={35} alt="Slack" />
      <span className="text-gray-800 font-medium">Slack</span>
    </div>
  </div>

  {/* KANAN – Deskripsi */}
  <div>
    <p className="text-gray-600 text-sm leading-relaxed">
      Guided a team of developers in creating complex web applications.
      Spearheaded the development, increasing customer retention by 30%.
    </p>
  </div>
</div>

    </section>
  );
}

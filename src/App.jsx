export default function CHIBISBrandSite() {
  const exampleWorks = [
    '/mnt/data/e1bce1b9-bf7d-452f-b614-85b69568f138.png',
    '/mnt/data/712b1dfd-5800-44ee-8484-bed1cf2ddc9d.png',
  ];
  const products = [
    {
      name: 'Meteor Shorts',
      color: 'Espresso Brown',
      desc: 'Графичный дизайн с эффектом взрыва и винтажным градиентом.',
    },
    {
      name: 'Star Motion Shorts',
      color: 'Cream White',
      desc: 'Минималистичные формы и футуристичные принты.',
    },
    {
      name: 'Future Tracksuit',
      color: 'Mocha Sand',
      desc: 'Оверсайз силуэт для новой коллекции CHIBIS.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f4ef] text-[#3b2a1f] font-sans overflow-hidden">
      {/* HERO */}
      <section className="relative px-8 md:px-20 pt-16 pb-24">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d7c2ad] blur-3xl opacity-30 rounded-full" />

        <nav className="flex items-center justify-between mb-20 relative z-10">
          <h1 className="text-3xl md:text-5xl font-black tracking-[0.3em]">
            CHIBIS
          </h1>

          <div className="hidden md:flex gap-10 text-sm uppercase tracking-widest">
            <a href="#about" className="hover:opacity-60 transition">
              About
            </a>
            <a href="#collection" className="hover:opacity-60 transition">
              Collection
            </a>
            <a href="#future" className="hover:opacity-60 transition">
              Future
            </a>
          </div>
        </nav>

        <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.4em] text-sm mb-6 text-[#8b6b52]">
              Российский streetwear бренд
            </p>

            <h2 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              CHIBIS
              <br />
              WORLD
            </h2>

            <p className="text-lg leading-8 max-w-xl text-[#6b5645] mb-10">
              CHIBIS — российский бренд одежды нового поколения. Минимализм, уличная энергия, премиальные ткани и футуристичные принты для будущих коллекций.
            </p>

            <div className="flex gap-5">
              <button className="bg-[#4d3525] text-white px-8 py-4 rounded-2xl text-sm uppercase tracking-widest shadow-xl hover:scale-105 transition">
                Каталог
              </button>

              <button className="border border-[#7c5f4c] px-8 py-4 rounded-2xl text-sm uppercase tracking-widest hover:bg-[#ede1d4] transition">
                Коллекция
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-[420px] h-[420px] rounded-full bg-[#c5a98f] opacity-30 blur-3xl" />

            <div className="relative bg-gradient-to-b from-[#6b4d39] to-[#2c1d14] rounded-[40px] p-8 shadow-2xl border border-[#9e826d]/30 w-full max-w-md">
              <div className="aspect-[4/5] rounded-[30px] bg-[#f4eee7] flex items-center justify-center overflow-hidden">
                <div className="text-center px-10">
                  <div className="text-8xl font-black tracking-wider mb-4 opacity-10">
                    C
                  </div>
                  <p className="uppercase tracking-[0.4em] text-sm text-[#7d5f4c] mb-3">
                    Новый дроп
                  </p>
                  <h3 className="text-4xl font-black mb-4">2026</h3>
                  <p className="text-[#6d5746] leading-7">
                    Эстетика бело-коричневого streetwear для нового поколения.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-8 md:px-20 py-24 bg-[#efe5da] border-y border-[#dccab9]"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.4em] text-sm mb-6 text-[#8b6b52]">
              Концепция
            </p>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Уличный стиль
              <br />
              будущего.
            </h2>
          </div>

          <p className="text-lg leading-9 text-[#5f4a3b]">
            CHIBIS объединяет минимализм, футуризм и графические принты.
            Коллекции создаются как визуальный стиль будущего — свободные
            силуэты, премиальные ткани и уникальная айдентика бренда.
          </p>
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="px-8 md:px-20 py-28">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <p className="uppercase tracking-[0.4em] text-sm mb-4 text-[#8b6b52]">
              Коллекция
            </p>
            <h2 className="text-5xl font-black">Примеры работ</h2>
          </div>

          <p className="max-w-md text-[#6b5645] leading-8">
            Дизайны будущих коллекций CHIBIS для российской аудитории и современного streetwear рынка.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <div
              key={index}
              className="group rounded-[32px] bg-white border border-[#e2d2c4] overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="h-[360px] bg-[#f6f0ea] overflow-hidden">
                <img
                  src={exampleWorks[index % exampleWorks.length]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-black">{item.name}</h3>
                  <span className="text-xs uppercase tracking-widest text-[#8b6b52]">
                    {item.color}
                  </span>
                </div>

                <p className="text-[#6b5645] leading-7">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE */}
      <section
        id="future"
        className="px-8 md:px-20 py-28 bg-[#2d2018] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[300px] font-black">
            C
          </div>
        </div>

        <div className="relative z-10 max-w-5xl">
          <p className="uppercase tracking-[0.4em] text-sm mb-6 text-[#c5a48a]">
            Новое поколение
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-10">
            Создаём
            <br />
            будущее моды.
          </h2>

          <p className="text-lg text-[#dbc8ba] leading-9 max-w-3xl mb-12">
            Новые худи, шорты, спортивные костюмы и oversized коллекции в
            эстетике CHIBIS. Бело-коричневая палитра, премиальные материалы и
            современный streetwear стиль.
          </p>

          <div className="flex flex-wrap gap-5">
            {['Streetwear', 'Oversized', 'Future', 'Premium', 'Minimal'].map(
              (tag) => (
                <div
                  key={tag}
                  className="px-6 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm uppercase tracking-widest text-sm"
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 md:px-20 py-10 bg-[#f8f4ef] flex flex-col md:flex-row justify-between items-center gap-5">
        <h3 className="text-2xl font-black tracking-[0.3em]">CHIBIS</h3>

        <p className="text-sm uppercase tracking-[0.3em] text-[#8b6b52]">
          Российский streetwear бренд
        </p>
      </footer>
    </div>
  );
}


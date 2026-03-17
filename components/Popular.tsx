import ProductCard from "@/components/ProductCard"

export default function Popular() {
  return (
    <section
    className="w-full bg-[#e8bcbc] bg-no-repeat bg-cover bg-center relative overflow-hidden"
    style={{
        backgroundImage: "url('/fon_popular.svg')",
    }}
    >

      {/* ФОН (отдельным слоем!) */}

      {/* КОНТЕНТ */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-10 py-10 md:py-20">

        {/* ЗАГОЛОВОК */}
        <div className="text-center relative mb-10 md:mb-16">

          <h2 className="text-[40px] md:text-[80px] font-bold text-[#ff5a5a] uppercase leading-none">
            ПОПУЛЯРНОЕ
          </h2>

          {/* отражение */}
          <h2 className="text-[40px] md:text-[80px] font-bold text-[#ff5a5a] uppercase leading-none opacity-20 scale-y-[-1] -mt-2">
            ПОПУЛЯРНОЕ
          </h2>

        </div>

        {/* ОСНОВНОЙ БЛОК */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">

          {/* ЛЕВАЯ КАРТИНКА */}
          <div className="flex-1 flex justify-center">
            <img
              src="/photo_popular.svg"
              alt="products"
              className="w-[280px] md:w-[500px]"
            />
          </div>

          {/* ПРАВАЯ ЧАСТЬ */}
          <div className="flex-1 flex flex-col items-center gap-8">

            {/* карточки */}
            <div className="flex gap-6 md:gap-10 justify-center">

              <ProductCard
                image="/darling_crem.svg"
                subtitle="крем для лица"
                title="DARLING red vita rescue"
                price="1 791 ₽"
              />

              <ProductCard
                image="/clarins_crem.svg"
                subtitle="крем для тела"
                title="CLARINS Soin Remodelant"
                price="5 525 ₽"
              />

            </div>

            {/* кнопка */}
            <button className="bg-[#5aa2d6] hover:bg-[#4a92c6] text-white px-8 md:px-12 py-3 md:py-4 rounded-full text-[14px] md:text-[18px] font-semibold shadow-xl">
              СМОТРЕТЬ ЕЩЕ
            </button>

          </div>

        </div>
      </div>
    </section>
  )
}
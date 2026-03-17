export default function Header() {
  return (
    <header className="w-full">

      {/* верхняя градиентная панель */}
        <div className="w-full bg-gradient-to-r from-[#f4a3a5] to-[#ff5a5a] text-white">
            <div className="max-w-[1440px] mx-auto h-[84px] flex items-center justify-between px-4 md:px-12">

                {/* логотип */}
                <div className="text-[23px] md:text-[30px] font-bold tracking-[0px] md:tracking-[1px] uppercase">
                НЕЖНО О КОЖЕ
                </div>

                {/* меню */}
                <nav className="flex gap-5 md:gap-8 text-[15px] font-black md:text-[16px] uppercase">
                <a href="#">поиск</a>
                <a href="/cart">корзина</a>
                <a href="#">о нас</a>
                </nav>

            </div>
        </div>

      {/* блок доставки */}
        <div className="w-full bg-[#FFFFF]">
            <div className="max-w-[1440px] mx-auto py-6 flex items-center justify-center gap-6">

            {/* линия */}
            <div className="flex-1 h-[2px] bg-red-400"></div>

            {/* текст */}
            <div className="text-center leading-tight">
                <div className="text-[16px] font-light">
                адрес доставки:
                </div>

                <div className="text-[20px] font-light">
                г. Москва, кузнецкий мост
                </div>
            </div>

            {/* линия */}
            <div className="flex-1 h-[2px] bg-[#FF6A6A]"></div>

            </div>
        </div>

    </header>
  );
}
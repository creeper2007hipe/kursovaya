type Props = {
  image: string
  title: string
  subtitle: string
  price: string
}

export default function ProductCard({
  image,
  title,
  subtitle,
  price,
}: Props) {
  return (
    <div className="relative bg-red rounded-[40px] px-6 py-8 
    md:px-8 md:py-10 w-[280px] md:w-[360px] text-center">

      {/* плюсик */}
      <div className="absolute top-4 left-4 w-12 h-12 bg-[#5aa2d6] rounded-full flex items-center justify-center text-white text-3xl leading-none shadow-md">
        +
      </div>


      {/* картинка */}
      <img
        src={image}
        alt={title}
        className="mx-auto mb-6 w-[140px] md:w-[180px]"
      />

      {/* подпись */}
      <p className="text-[16px] md:text-[18px] mb-2">
        {subtitle}
      </p>

      {/* название */}
      <h3 className="font-bold text-[22px] md:text-[28px] leading-tight">
        {title}
      </h3>

      {/* цена */}
      <p className="text-[#3b82f6] text-[28px] md:text-[40px] font-bold mt-4">
        {price}
      </p>

    </div>
  )
}
const textColors = { black: "text-canvas", white: "text-ink-light" };
const hoverColors = { black: "group-hover:text-canvas", white: "group-hover:text-ink-light", "white/90": "group-hover:text-ink-light/90" };

interface ButtonType {
    label: string,
    bg: string,
    bgmask: string,
    font: string,
    textColor: keyof typeof textColors
    textColorHover: keyof typeof hoverColors
    onClick?: () => void | Promise<void>
}

const ButtonFill = ({label, bg, bgmask, font, textColor, textColorHover, onClick}: ButtonType) => {
  return (
      <div
              className='relative group w-full h-full rounded-2xl overflow-hidden cursor-pointer border-1 border-canvas shadow-md'
            >
              <div className={`relative text-center ${textColors[textColor]} ${bg} group-hover:bg-ink-light  ${hoverColors[textColorHover]} text-[18px] leading-5 px-3 py-2 transition-all ease-in-out duration-500`}>
                <button
                onClick={onClick} 
                className={`relative z-10 font-${font} cursor-pointer group-hover:scale-110 transition-all ease-in-out duration-300`}>
                  {label}
                </button>
              </div>
              <div 
              className={`absolute top-0 left-0 w-[0%] group-hover:w-[100%]
               h-full ${bgmask} transition-all ease-in-out duration-500`}/>
            </div>
  )
}

export default ButtonFill

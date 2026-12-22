"use client";
import Image from 'next/image';
import gsap from 'gsap';
import { heroimages } from "@/assets";
import { useState, useRef, useEffect } from 'react';
import { headInfo } from "@/app/components/index";

const Header = () => {
  const heroimage = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const handleClick = (id: number) => {
    setActiveId((prevId) =>  (prevId === id ? null : id));
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!heroimage.current) return;
    gsap.fromTo(heroimage.current, 
      {
      x:-700,
      opacity:0,
      filter: 'blur(20px)',
      },
      {
        x: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power2.out',
      }
)
  }, [show]);

  return (
    <header className="flex flex-col justify-center items-center w-full mt-30">
      
       <article className="relative z-20 hidden w-full justify-center bg-header-surface md:flex">
          <section className="site-container">
            <nav aria-label="Coleções e categorias" className="relative flex flex-wrap justify-center gap-x-1 gap-y-1 py-1 sm:gap-x-4">
              {headInfo.map((item) => (
                <div
                  className='md:relative'
                  key={item.id}
                  >
                  <button
                    onClick={() => handleClick(item.id)}
                    type="button"
                    aria-expanded={activeId === item.id}
                    className="min-h-10 cursor-pointer rounded-lg px-2 text-sm font-medium text-foreground hover:bg-canvas/10 focus-visible:outline-2 focus-visible:outline-accent sm:px-4"
                  >
                    {item.name}
                  </button>
                  {activeId === item.id && (
                  <article className='absolute inset-x-0 top-full z-10 rounded-2xl border border-canvas/15 bg-header-surface shadow-xl md:left-1/2 md:right-auto md:w-72 md:-translate-x-1/2'>
                    <section className='grid grid-cols-2 gap-x-8 gap-y-2 p-4'>
                      {item.links.map((link, index) => (
                        <a key={index} href="#" className="text-sm font-medium text-foreground hover:underline">{link}</a>
                      ))}
                    </section>
                  </article>
                )}
                </div>
              ))}
            </nav>
          </section>
        </article>
         <article className='site-container flex h-170 items-center lg:h-210'>
        {show && (
            <div
              ref={heroimage}
              className='w-full'>
              <Image
                className='w-full h-130 lg:h-190 object-cover object-[38%_center] rounded-3xl shadow-lg'
              src={heroimages.imgPath}
              alt="Três pessoas com roupas urbanas caminhando em uma rua industrial"
              sizes="(min-width: 1600px) 1504px, (min-width: 534px) 94vw, calc(100vw - 32px)"
            />
          </div>
        )}
        </article>
    </header>
  )
}

export default Header

"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { db } from "../config/config-firebase";
import { getDocs, collection } from "firebase/firestore";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import ItemsCard from "./ItemsCard";
import type { ProdutosTipos, ItemsSectionProps } from "../types/index";
gsap.registerPlugin(ScrollTrigger);

const ItemsSection = ({ label, category }: ItemsSectionProps) => {
  const [produtos, setProdutos] = useState<ProdutosTipos[]>([]);
  // ⚠️ ATENÇÃO: Removemos a declaração de produtoscolecaoRef daqui para que não seja uma dependência instável.
  const scrollRef = useRef<HTMLDivElement>(null);
  const [underline, setUnderline] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);


  // Use useMemo para garantir que a referência da coleção só seja criada uma vez.
  // No entanto, como 'db' é estável e 'products' é constante, 
  // é mais limpo chamar collection(db, "products") diretamente no useEffect.
  
  useEffect(() => {
    // Definimos a referência da coleção DENTRO do useEffect
    const produtoscolecaoRef = collection(db, "products");
    
    const getProdutos = async () => {
      try {
        // Como getDocs é uma função que não depende de nada além do category e da referência estável,
        // a única dependência que deve acionar a busca é o 'category'.
        const data = await getDocs(produtoscolecaoRef);
        const filteredData: ProdutosTipos[] = data.docs.map((doc) => ({
          ...(doc.data() as ProdutosTipos),
          id: doc.id,
        }));

        if (category === "em-alta") {
          setProdutos(filteredData.filter((item) => item.emAlta === true));
        } else {
          const produtosFiltrados = filteredData.filter(
            (item) => item.category === category
          );
          setProdutos(produtosFiltrados);
        }
      } catch (err) {
        console.error("Erro ao buscar produtos:", err);
      }
    };
    getProdutos();
    // A única dependência que deve acionar a re-execução é o 'category'.
    // A referência 'produtoscolecaoRef' é criada internamente e é estável.
  }, [category]); 

  // --- O resto dos useEffects de animação e o código JSX permanecem os mesmos ---

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            end: "top 30%",
            toggleActions: "play none none none",
            scrub: false,
            markers: false,
            onEnter: () => {
              setUnderline(true);
            },
          },
        }
      );
    }, element);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!produtos.length) return;

    const ctx = gsap.context(() => {
      gsap.from(".card-item", {
        opacity: 0,
        x: 30,
        duration: 0.6,
        stagger: 0.2, // cada card demora 0.2s a mais
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef); // usa sectionRef como contexto

    return () => ctx.revert();
  }, [produtos]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <article id={category} ref={sectionRef} className="site-container min-w-0 scroll-mt-40 py-10">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col items-start gap-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-5xl font-bold text-header-surface">{label}</h1>
            <div
              className={`h-1 bg-header-surface transition-all duration-1000 ease-in-out ${
                underline ? "w-full" : "w-0"
              }`}
            />
          </div>
          <a
            className="group relative w-30 overflow-hidden rounded border-2 border-header-surface"
            style={{ color: "var(--header-surface, #e8e8e8)" }}
            href="#"
          >
            <span className="relative z-10 block px-3 py-2 text-[18px] font-extralight leading-5 group-hover:text-black">
              VER TODOS
            </span>
            <div className="absolute inset-y-0 left-0 w-0 bg-header-surface transition-all duration-500 ease-in-out group-hover:w-full" />
          </a>
        </div>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <button
            type="button"
            aria-label="Ver produtos anteriores"
            onClick={() => scroll("left")}
            className="storefront-light-text group cursor-pointer"
          >
            <ArrowLeft size={40} className="transition-transform ease-in-out group-hover:scale-120" />
          </button>
          <button
            type="button"
            aria-label="Ver produtos seguintes"
            onClick={() => scroll("right")}
            className="storefront-light-text group cursor-pointer"
          >
            <ArrowRight size={40} className="transition-transform ease-in-out group-hover:scale-120" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="scrollbar-custom mt-6 min-w-0 overflow-x-auto overscroll-x-contain">
        <div className="flex w-max gap-4 pb-3 md:gap-6">
          {produtos.map((item) => (
            <Link className="shrink-0" href={`/buy/${item.id}`} key={item.id}>
              <ItemsCard item={item} />
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ItemsSection;

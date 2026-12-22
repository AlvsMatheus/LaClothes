"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { navmessages } from "@/app/components/index";
import { logoImg } from "@/assets";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { db } from "../config/config-firebase";
import { getDocs, collection } from "firebase/firestore";

interface Produto {
  id: string;
  nome: string;
  price: number;
  stock: number;
  imgPath: string;
  category: string;
  emAlta?: boolean;
}

const NavBar = () => {
  const [index, setIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const mobileMenuRef = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState<string>("");
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [filtered, setFiltered] = useState<Produto[]>([]);
  const query = (search || "").toLowerCase();
  const produtoscolecaoRef = collection(db, "products");

  useEffect(() => {
    const getProdutos = async () => {
      try {
        const data = await getDocs(produtoscolecaoRef);
        const allProdutos: Produto[] = data.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Produto, "id">),
        }));
        setProdutos(allProdutos);
      } catch (err) {
        console.error(err);
      }
    };
    getProdutos();
  }, [produtoscolecaoRef]);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setFiltered([]);
      return;
    }

    setFiltered(produtos.filter((p) => p.nome?.toLowerCase().startsWith(q)));
  }, [query, produtos]);

  useEffect(() => {
    if (!textRef.current) return;

    const tl = gsap.timeline();

    tl.fromTo(
      textRef.current,
      { x: -70, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" } // entra suave
    )
      .to(textRef.current, { duration: 1.8 }) // fica parado
      .to(textRef.current, {
        x: 70,
        opacity: 0,
        duration: 0.6,
        ease: "power2.in",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % navmessages.length);
        },
      });

    return () => {
      tl.kill();
    };
  }, [index]);

  return (
    <>
      <article className="fixed top-0 left-0 w-full z-50 flex flex-col bg-header-surface">
        <div className="flex h-10 items-center justify-center overflow-hidden" style={{ backgroundColor: "var(--canvas, #000)", color: "var(--ink-light, #fff)" }}>
          <p
            ref={textRef}
            className="font-extralight whitespace-nowrap px-4"
          >
            {navmessages[index].text}
          </p>
        </div>

        {/* Mobile */}
        <div className="site-container relative flex h-20 items-center justify-between md:hidden">
          <button type="button" aria-label="Abrir menu" aria-haspopup="dialog" aria-controls="mobile-menu" className="grid size-11 place-items-center rounded-full hover:bg-canvas/10" onClick={() => mobileMenuRef.current?.showModal()}>
            <Menu />
          </button>
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/">
              <Image className="h-10 w-30" src={logoImg.imgPath} alt="Logo" />
            </Link>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden h-20 w-full items-center justify-center md:flex">
          <section className="site-container grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
            <div
              role="search"
              className="group/search relative w-full max-w-xs justify-self-start"
              onKeyDown={(event) => {
                if (event.key === "Escape" && search) {
                  setSearch("");
                  searchRef.current?.focus();
                }
              }}
            >
              <div className="flex h-11 items-center gap-3 rounded-full border border-canvas/10 bg-ink-light/70 px-4 text-foreground transition-colors hover:border-canvas/25 focus-within:border-canvas/40 focus-within:bg-ink-light">
                <Search size={17} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                <input
                  ref={searchRef}
                  onChange={(event) => setSearch(event.target.value)}
                  value={search}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-foreground/65"
                  type="text"
                  aria-label="Buscar produtos"
                  placeholder="Buscar produtos"
                />
                {search && (
                  <button
                    type="button"
                    aria-label="Limpar busca"
                    onClick={() => {
                      setSearch("");
                      searchRef.current?.focus();
                    }}
                    className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-canvas/10 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
              {search.trim() && filtered.length > 0 && (
                <ul className="absolute left-0 top-full z-10 mt-2 hidden max-h-80 w-max min-w-full max-w-[min(24rem,70vw)] overflow-y-auto overscroll-contain rounded-2xl border border-canvas/10 bg-ink-light p-1.5 text-foreground shadow-xl group-focus-within/search:block">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <Link
                        onClick={() => setSearch("")}
                        href={`/buy/${item.id}`}
                        className="group/result flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-header-surface focus-visible:bg-header-surface focus-visible:outline-2 focus-visible:-outline-offset-2"
                      >
                        <Image
                          src={item.imgPath}
                          alt=""
                          height={44}
                          width={44}
                          className="size-11 shrink-0 rounded-lg bg-surface-light object-cover"
                        />
                        <span className="min-w-0 flex-1 break-words text-sm font-medium leading-snug">
                          {item.nome}
                        </span>
                        <span aria-hidden="true" className="shrink-0 opacity-40 group-hover/result:opacity-100">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Link href="/" className="justify-self-center">
              <Image className="h-10 w-30" src={logoImg.imgPath} alt="Logo" />
            </Link>
            <span className="flex items-center gap-3 justify-self-end">
              <Link href="/user">
                <User />
              </Link>
              <a href="">
                <Heart />
              </a>
              <Link href="/cart">
                <ShoppingBag />
              </Link>
            </span>
          </section>
        </div>
      </article>

      <dialog
        id="mobile-menu"
        ref={mobileMenuRef}
        aria-labelledby="mobile-menu-title"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-surface-base p-0 text-ink-light"
      >
        <div className="mx-auto min-h-full max-w-lg px-6 pb-8 pt-6">
          <div className="mb-2 flex items-center justify-between border-b border-ink-light/15 pb-4">
            <h2 id="mobile-menu-title" className="text-lg font-semibold tracking-tight">
              Menu
            </h2>
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => mobileMenuRef.current?.close()}
              className="grid size-11 place-items-center rounded-full border border-ink-light/20 hover:bg-ink-light/10 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={"Navegação móvel"}>
            <ul className="divide-y divide-ink-light/10">
              {[
                { href: "/", label: "Início" },
                { href: "/#em-alta", label: "Em alta" },
                { href: "/#roupas", label: "Roupas" },
                { href: "/#acessorios", label: "Acessórios" },
                { href: "/#calcados", label: "Calçados" },
                { href: "/user", label: "Minha conta" },
                { href: "/cart", label: "Carrinho" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => mobileMenuRef.current?.close()}
                    className="flex min-h-13 items-center px-1 text-base font-medium transition-colors hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
};

export default NavBar;

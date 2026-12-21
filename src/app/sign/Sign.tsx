"use client";
import { useState, type FormEvent } from "react";
import { auth, googleProvider } from "../config/config-firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { logoGoogle } from "@/assets";
import Image from "next/image";
import signStreetwear from "@/assets/sign-streetwear.png";

const Sign = () => {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let cred = null;
      if (mode === "Login") {
        cred = await signInWithEmailAndPassword(auth, email, password);
      } else {
        cred = await createUserWithEmailAndPassword(auth, email, password);
      }

      if (cred) {
        console.log("UID do user:", cred.user.uid);
        router.push("/user");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const signInGoogle = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const cred = await signInWithPopup(auth, googleProvider);

      if (cred) {
        console.log("UID Google do user:", cred.user.uid)
        router.push("/user")
      }
    } catch (err) {
      console.error(err);
    }
  };

  const [mode, setMode] = useState<"Login" | "Register">("Register");
  const isLogin = mode === "Login";
  const inputStyle =
    "h-12 w-full rounded-xl border border-ink-light/15 bg-surface-base px-4 text-ink-light outline-none placeholder:text-ink-subtle focus-visible:border-accent";

  return (
    <section className="min-h-screen bg-surface-base px-4 pb-12 pt-36 text-ink-light sm:px-6 md:pt-40">
      <div className="isolate relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-ink-light/10 bg-surface-panel p-2 shadow-2xl">
        <div className={`relative flex items-center px-5 py-8 sm:px-10 md:min-h-[34rem] md:w-1/2 md:motion-safe:transition-transform md:motion-safe:duration-700 md:motion-safe:ease-in-out ${isLogin ? "md:translate-x-full" : ""}`}>
          <div className="mx-auto w-full max-w-sm">
            <h1 className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">
              {isLogin ? "Entre na sua conta" : "Crie sua conta"}
            </h1>

            <form method="post" onSubmit={signIn} className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium">
                E-mail
                <input
                  className={inputStyle}
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Senha
                <input
                  className={inputStyle}
                  type="password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              <button
                type="submit"
                className="mt-2 min-h-12 cursor-pointer rounded-xl bg-accent px-4 font-semibold text-surface-base transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {isLogin ? "Entrar" : "Cadastrar"}
              </button>
              {isLogin && (
                <button
                  type="button"
                  onClick={signInGoogle}
                  className="flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-xl border border-ink-light/15 px-4 text-sm font-medium transition-colors hover:bg-ink-light/10 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <Image src={logoGoogle.imgPath} alt="" width={20} height={20} />
                  Entrar com Google
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={() => {
                setPassword("");
                setMode(isLogin ? "Register" : "Login");
              }}
              className="mt-5 min-h-10 cursor-pointer rounded text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {isLogin ? "Criar uma conta" : "Já tenho conta"}
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-2 z-10 hidden md:block" aria-hidden="true">
          <div className={`relative h-full w-1/2 overflow-hidden rounded-[1.5rem] border border-ink-light/10 bg-surface-raised shadow-2xl motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out ${isLogin ? "" : "translate-x-full"}`}>
            <Image
              src={signStreetwear}
              alt=""
              fill
              sizes="(min-width: 1100px) 504px, (min-width: 768px) 50vw, 1px"
              className="object-cover object-[center_32%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sign;

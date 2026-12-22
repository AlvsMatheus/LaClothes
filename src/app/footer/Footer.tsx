import React from 'react'
import Image from 'next/image'
import { logoGithub, logoLinkedin } from '@/assets'

const Footer = () => {
  return (
    <article className='flex min-h-100 w-full flex-col justify-between gap-5 bg-footer-surface py-5 md:gap-20'>
        <section className='site-container grid min-h-50 grid-cols-2 items-start content-center gap-x-6'>
            <ul className='flex flex-col justify-center items-start gap-2 text-ink-light'>
                <li>Meu perfil</li>
                <li>Meu carrinho</li>
                <li>Produtos</li>
            </ul>
            <ul className='flex flex-col items-start gap-2 justify-self-end text-ink-light'>
                <li>Sobre Nós</li>
                <li>Contate-nos</li>
                <li className='md:text-center'>{':)'}</li>
            </ul>
        </section>
        <section className='site-container flex flex-wrap items-center justify-between gap-4 text-ink-light'>
            <section className='flex items-center'>&copy;Matheus Alves {new Date().getFullYear()} all rights reserved</section>
            <section className='ms-auto flex items-center gap-4'>
                <span>
                <a 
                target='_blank'
                href="https://www.linkedin.com/in/alvmatheuus/">
                    <Image
                    width={40}
                    height={40}
                    src={logoLinkedin.imgPath}
                    alt='Logo do Linkedin'
                    />
                </a>
                </span>
                <span>
                <a 
                target='_blank'
                href="https://github.com/AlvsMatheus">
                    <Image
                    width={40}
                    height={40}
                    src={logoGithub.imgPath}
                    alt='Logo do Github'
                    />
                </a>
                </span>
            </section>
        </section>
    </article>
  )
}

export default Footer

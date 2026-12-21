"use client"
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { db } from '.././../config/config-firebase'  // ajuste o path se precisar
import { doc, getDoc } from 'firebase/firestore'
import BuyCard from './BuyCard'
import type { ProdutosTipos } from '@/app/types'
import { loadingImg } from '@/assets'
import Image from 'next/image'

const Page = () => {
  const params = useParams()
  const id = params.id as string
  const [produto, setProduto] = useState<ProdutosTipos | null>(null)

  useEffect(() => {
    const fetchProduto = async () => {
      try {
        const docRef = doc(db, "products", id)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          setProduto({ ...(docSnap.data() as ProdutosTipos), id: docSnap.id })
        } else {
          console.log("Produto não encontrado")
        }
      } catch (error) {
        console.error("Erro ao buscar produto:", error)
      }
    }

    if (id) fetchProduto()
  }, [id])

  if (!produto) {
    return (
      <div className="flex bg-canvas justify-center items-center h-screen text-ink-light">
         <Image
          src={loadingImg.imgPath} 
          alt="loading gif"
          height={100}
          width={100}
          unoptimized={true} 
        />
      </div>
    )
  }

  return (
    <article className="mt-30 min-h-screen w-full bg-surface-base px-4 py-6 sm:px-6 sm:py-10">
        {produto && <BuyCard produto={produto}/>}
    </article>
  )
}

export default Page

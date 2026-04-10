"use client"

import { useEffect, useState } from "react";
import { Champs } from "./lib/api";

export default function Home() {



  interface Champ {
    name: string,
    title: string,
    id: number,
    summary: string,
    image: {
      medium: string,
      original: string | null,
    }
    genres: string[],
  }

  const [lista, setLista] = useState<Champ[]>([])
  const [loading, setLoading] = useState(false)




  useEffect(() => {
    async function buscarShows() {
      try {
        setLoading(true)

        const dados = await Champs();
        setLista(dados);

      } finally {
        setLoading(false);
      }
    }
    buscarShows()
  }, [])

  if (loading) {
    return (
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <nav className="fixed top-0 w-full z-50 bg-neutral-700 backdrop-blur-xl transition-all">
          <div className="flex justify-center items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
            <div className="text-2xl font-bold tracking-tighter text-white">
              ShowsSearch
            </div>
            <div className="flex-1 max-w-md ml-8">
              <div
                className="relative group flex items-center px-4 py-2">
                <input
                  className="bg-white rounded-full p-2 focus:ring-0 w-full text-on-surface-variant text-sm"
                  placeholder="Procure por shows..." type="text" />
              </div>
            </div>
          </div>
        </nav>
        <div className="h-screen flex justify-center items-center text-white font-bold">
          Carregando catálogo...
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <nav className="fixed top-0 w-full z-50 bg-neutral-700 backdrop-blur-xl transition-all">
          <div className="flex justify-center items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
            <div className="text-2xl font-bold tracking-tighter text-white">
              ShowsSearch
            </div>
            <div className="flex-1 max-w-md ml-8">
              <div
                className="relative group flex items-center px-4 py-2">
                <input
                  className="bg-white rounded-full p-2 focus:ring-0 w-full text-on-surface-variant text-sm"
                  placeholder="Procure por shows..." type="text" />
              </div>
            </div>
          </div>
        </nav>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 m-20 gap-8">
        {lista.map((shows) => (
          <article
            key={shows.id} className="text-white flex flex-col bg-neutral-700 rounded-xl overflow-hidden transition-all hover:translate-y-[-4px] group">
            <header className="p-6 pb-4">
              <span
                className="text-[11px] font-bold tracking-widest text-tertiary uppercase mb-1 block">{shows.genres.join(" | ")}</span>
              <h3 className="text-xl font-bold text-on-surface leading-tight">{shows.name}</h3>
            </header>
            <div className="relative aspect-ratio w-full overflow-hidden px-6">
              <img className="w-full h-full object-fit:contain rounded-lg bg-surface-dim"
                data-alt="Modern minimalist data visualization on a glass screen with deep blue and cool cyan lighting accents"
                src={shows.image.medium} />
            </div>
            <div className="p-6 pt-4">
              <p dangerouslySetInnerHTML={{ __html: shows.summary }} className="text-on-surface-variant text-sm leading-relaxed"></p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

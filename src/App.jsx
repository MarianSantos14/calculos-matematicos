import { useState } from 'react'
import Matrizes from './components/Matrizes'
import Determinante from './components/Determinante'
import Pitagoras from './components/Pitagoras'

function App() {
  const [pagina, setPagina] = useState('matrizes')

  const navegacao = [
    { id: 'matrizes', nome: 'Operações com Matrizes', icone: '▦' },
    { id: 'determinante', nome: 'Determinantes', icone: '▤' },
    { id: 'pitagoras', nome: 'Teorema de Pitágoras', icone: '△' }
  ]

  return (
    <div className="min-h-screen bg-white bg-[linear-gradient(rgba(218,180,197,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(218,180,197,0.35)_1px,transparent_1px)] bg-[size:33px_33px] p-4 sm:p-6">

      <header className="mx-auto mb-8 max-w-5xl text-center">
        <h1 className="font-[Caveat] text-5xl font-bold text-pink-500 sm:text-7xl">
          Cálculos Matemáticos
        </h1>
      </header>

      <nav className="mx-auto mb-8 flex max-w-5xl flex-wrap justify-center gap-3">
        {navegacao.map(item => (
          <button
            key={item.id}
            onClick={() => setPagina(item.id)}
            className={`rounded-xl border-2 px-4 py-3 text-sm font-bold transition-all hover:-translate-y-1 sm:text-base ${
              pagina === item.id
                ? 'border-pink-500 bg-pink-500 text-white shadow-[0_4px_0_#be527f]'
                : 'border-pink-200 bg-white text-pink-700 hover:bg-pink-50'
            }`}
          >
            <span className="mr-2 text-lg">{item.icone}</span>
            {item.nome}
          </button>
        ))}
      </nav>

      <main className="mx-auto max-w-5xl rounded-3xl border-2 border-pink-200 bg-white/95 p-5 shadow-lg sm:p-9">

        {pagina === 'matrizes' && <Matrizes />}

        {pagina === 'determinante' && <Determinante />}

        {pagina === 'pitagoras' && <Pitagoras />}

      </main>

      <footer className="py-6 text-center font-[Caveat] text-2xl font-bold text-pink-600">
        Feito por Mariana, Haléxya e Nicoly
      </footer>

    </div>
  )
}

export default App
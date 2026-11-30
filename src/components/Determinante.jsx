import { useState } from 'react'

function Determinante() {
  const [tamanho, setTamanho] = useState(2)
  const [matriz, setMatriz] = useState([
    ['', ''],
    ['', '']
  ])
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')

  function criarMatriz(n) {
    return Array.from({ length: n }, () => Array(n).fill(''))
  }

  function alterarTamanho(n) {
    setTamanho(n)
    setMatriz(criarMatriz(n))
    setResultado(null)
    setErro('')
  }

  function atualizarValor(i, j, valor) {
    const nova = matriz.map(linha => [...linha])
    nova[i][j] = valor
    setMatriz(nova)
    setResultado(null)
  }

  function calcular() {
    setErro('')
    setResultado(null)

    const preenchida = matriz.every(linha =>
      linha.every(valor =>
        valor.trim() !== '' && Number.isFinite(Number(valor))
      )
    )

    if (!preenchida) {
      setErro('Preencha todos os campos da matriz!')
      return
    }

    const m = matriz.map(linha => linha.map(Number))

    let determinante

    if (tamanho === 2) {
      // Fórmula: a*d - b*c
      determinante =
        m[0][0] * m[1][1] -
        m[0][1] * m[1][0]
    } else {
      // Regra de Sarrus
      const [a, b, c] = m[0]
      const [d, e, f] = m[1]
      const [g, h, i] = m[2]

      const diagonaisPositivas =
        a * e * i +
        b * f * g +
        c * d * h

      const diagonaisNegativas =
        c * e * g +
        b * d * i +
        a * f * h

      determinante = diagonaisPositivas - diagonaisNegativas
    }

    setResultado(determinante)
  }

  function limpar() {
    setMatriz(criarMatriz(tamanho))
    setResultado(null)
    setErro('')
  }

  return (
    <div>
      <h2 className="mb-2 font-[Caveat] text-3xl font-bold text-pink-800 sm:text-4xl text-center">
        Determinantes
      </h2>

      <p className="mb-7 text-sm text-gray-600 text-center">
        Informe os valores da matriz para calcular seu determinante.
      </p>

      {/* TAMANHO */}
      <div className="mb-7">
        <label className="mb-3 block font-bold text-pink-900">
          Ordem da matriz:
        </label>

        <div className="flex gap-3">
          {[2, 3].map(n => (
            <button
              key={n}
              onClick={() => alterarTamanho(n)}
              className={`rounded-xl border-2 px-6 py-2 font-bold ${
                tamanho === n
                  ? 'border-pink-500 bg-pink-500 text-white'
                  : 'border-pink-200 text-pink-700'
              }`}
            >
              {n} × {n}
            </button>
          ))}
        </div>
      </div>

      {/* MATRIZ */}
      <div className="rounded-2xl bg-pink-50 p-7">
        <h3 className="mb-4 text-center font-[Caveat] text-2xl font-bold text-pink-800">
          Matriz {tamanho} × {tamanho}
        </h3>

        <div className="flex justify-center">
          <div className="rounded-lg border-x-4 border-pink-400 bg-white p-3">
            <div className={`grid gap-2 ${tamanho === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {matriz.map((linha, i) =>
                linha.map((valor, j) => (
                  <input
                    key={`${i}-${j}`}
                    type="number"
                    value={valor}
                    placeholder="0"
                    onChange={e => atualizarValor(i, j, e.target.value)}
                    className="h-12 w-14 rounded-lg border-2 border-pink-200 bg-pink-50 text-center font-bold text-pink-800 outline-none focus:border-pink-500 sm:w-16"
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ERRO */}
      {erro && (
        <p className="mt-5 rounded-xl bg-red-100 p-3 text-center font-bold text-red-600">
          {erro}
        </p>
      )}

      {/* BOTÕES */}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          onClick={calcular}
          className="rounded-xl bg-pink-500 px-8 py-3 font-bold text-white shadow-[0_4px_0_#be527f] transition hover:-translate-y-1 hover:bg-pink-600"
        >
          Calcular determinante
        </button>

        <button
          onClick={limpar}
          className="rounded-xl border-2 border-pink-300 px-8 py-3 font-bold text-pink-600 hover:bg-pink-50"
        >
          Limpar
        </button>
      </div>

      {/* RESULTADO */}
      {resultado !== null && (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-pink-400 bg-pink-50 p-6">
          <h3 className="mb-4 text-center font-[Caveat] text-3xl font-bold text-pink-700">
            Resultado
          </h3>

          <p className="text-center text-4xl font-black text-pink-600">
            det(A) = {Number(resultado.toFixed(6))}
          </p>

          <p className="mt-3 text-center text-sm text-gray-600">
            {resultado === 0
              ? 'O determinante é zero. A matriz é singular.'
              : 'Determinante calculado com sucesso!'}
          </p>
        </div>
      )}

      {/* EXPLICAÇÃO */}
      <div className="mt-8 rounded-xl bg-white p-4 text-sm leading-relaxed text-gray-600 text-center">
        <h3 className="mb-2 font-bold text-pink-800">
          Fórmulas:
        </h3>

        {tamanho === 2 ? (
          <>
            <p>Para matrizes 2×2:</p>
            <p className="my-3 text-center text-xl font-bold text-pink-700">
              det(A) = a · d − b · c
            </p>
          </>
        ) : (
          <>
            <p>Para matrizes 3×3, utilizamos a regra de Sarrus.</p>
            <p className="my-3 text-center text-xl font-bold text-pink-700">
              det(A) = diagonais positivas − negativas
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default Determinante

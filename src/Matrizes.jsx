
import { useState } from 'react'

const formatNumber = value =>
  Number(value.toFixed(6)).toString()

function criarMatriz(tamanho) {
  return Array.from({ length: tamanho }, () =>
    Array(tamanho).fill('')
  )
}

function Matrizes() {
  const [operacao, setOperacao] = useState('adicao')
  const [tamanho, setTamanho] = useState(2)
  const [matrizA, setMatrizA] = useState(criarMatriz(2))
  const [matrizB, setMatrizB] = useState(criarMatriz(2))
  const [escalar, setEscalar] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')

  function alterarTamanho(n) {
    setTamanho(n)
    setMatrizA(criarMatriz(n))
    setMatrizB(criarMatriz(n))
    setResultado(null)
    setErro('')
  }

  function atualizarMatriz(matriz, setMatriz, i, j, valor) {
    const nova = matriz.map(linha => [...linha])
    nova[i][j] = valor
    setMatriz(nova)
    setResultado(null)
  }

  function calcular() {
    setErro('')
    setResultado(null)

    const validar = matriz =>
      matriz.every(linha =>
        linha.every(valor =>
          valor.trim() !== '' && Number.isFinite(Number(valor))
        )
      )

    if (!validar(matrizA)) {
      setErro('Preencha todos os campos da Matriz A.')
      return
    }

    if (operacao !== 'escalar' && !validar(matrizB)) {
      setErro('Preencha todos os campos da Matriz B.')
      return
    }

    const A = matrizA.map(linha => linha.map(Number))
    let resultadoFinal

    if (operacao === 'escalar') {
      if (escalar.trim() === '' || !Number.isFinite(Number(escalar))) {
        setErro('Informe um valor válido para o escalar.')
        return
      }

      resultadoFinal = A.map(linha =>
        linha.map(valor => valor * Number(escalar))
      )
    } else {
      const B = matrizB.map(linha => linha.map(Number))

      resultadoFinal = A.map((linha, i) =>
        linha.map((valor, j) =>
          operacao === 'adicao'
            ? valor + B[i][j]
            : valor - B[i][j]
        )
      )
    }

    setResultado(resultadoFinal)
  }

  function limpar() {
    setMatrizA(criarMatriz(tamanho))
    setMatrizB(criarMatriz(tamanho))
    setEscalar('')
    setResultado(null)
    setErro('')
  }

  return (
    <div>
      <h2 className="mb-2 text-center font-[Caveat] text-3xl font-bold text-pink-800 sm:text-4xl">
        Operações com Matrizes
      </h2>

      <p className="mb-7 text-center text-sm text-gray-600">
        Escolha a operação, informe os valores e calcule o resultado.
      </p>

      {/* OPERAÇÃO */}
      <div className="mb-7">
        <label className="mb-3 block font-bold text-pink-900">
          Escolha a operação:
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { id: 'adicao', nome: 'Adição (+)' },
            { id: 'subtracao', nome: 'Subtração (−)' },
            { id: 'escalar', nome: 'Multiplicação por escalar (×)' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setOperacao(item.id)
                setResultado(null)
                setErro('')
              }}
              className={`rounded-xl border-2 p-3 text-sm font-bold transition ${
                operacao === item.id
                  ? 'border-pink-500 bg-pink-100 text-pink-800'
                  : 'border-pink-200 text-gray-600 hover:bg-pink-50'
              }`}
            >
              {item.nome}
            </button>
          ))}
        </div>
      </div>

      {/* TAMANHO */}
      <div className="mb-7">
        <label className="mb-3 block font-bold text-pink-900">
          Tamanho das matrizes:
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

      {/* MATRIZES */}
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-pink-50 p-5">

        {/* MATRIZ A */}
        <div className="text-center">
          <h3 className="mb-3 font-[Caveat] text-2xl font-bold text-pink-800">
            Matriz A
          </h3>

          <div className="rounded-lg border-x-4 border-pink-400 bg-white p-3">
            <div className={`grid gap-2 ${tamanho === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {matrizA.map((linha, i) =>
                linha.map((valor, j) => (
                  <input
                    key={`${i}-${j}`}
                    type="number"
                    value={valor}
                    placeholder="0"
                    onChange={e =>
                      atualizarMatriz(matrizA, setMatrizA, i, j, e.target.value)
                    }
                    className="h-12 w-14 rounded-lg border-2 border-pink-200 bg-pink-50 text-center font-bold text-pink-800 outline-none focus:border-pink-500 sm:w-16"
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* ESCALAR OU SINAL */}
        {operacao === 'escalar' ? (
          <div className="text-center">
            <h3 className="mb-3 font-[Caveat] text-2xl font-bold text-pink-800">
              Escalar (k)
            </h3>

            <input
              type="number"
              value={escalar}
              placeholder="Valor"
              onChange={e => {
                setEscalar(e.target.value)
                setResultado(null)
              }}
              className="h-12 w-24 rounded-lg border-2 border-pink-300 bg-white text-center font-bold text-pink-800 outline-none focus:border-pink-500"
            />
          </div>
        ) : (
          <span className="font-[Caveat] text-5xl font-bold text-pink-500">
            {operacao === 'adicao' ? '+' : '−'}
          </span>
        )}

        {/* MATRIZ B */}
        {operacao !== 'escalar' && (
          <div className="text-center">
            <h3 className="mb-3 font-[Caveat] text-2xl font-bold text-pink-800">
              Matriz B
            </h3>

            <div className="rounded-lg border-x-4 border-pink-400 bg-white p-3">
              <div className={`grid gap-2 ${tamanho === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {matrizB.map((linha, i) =>
                  linha.map((valor, j) => (
                    <input
                      key={`${i}-${j}`}
                      type="number"
                      value={valor}
                      placeholder="0"
                      onChange={e =>
                        atualizarMatriz(matrizB, setMatrizB, i, j, e.target.value)
                      }
                      className="h-12 w-14 rounded-lg border-2 border-pink-200 bg-pink-50 text-center font-bold text-pink-800 outline-none focus:border-pink-500 sm:w-16"
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ERRO */}
      {erro && (
        <p className="mt-5 rounded-xl bg-pink-100 p-3 text-center font-bold text-red-600">
          {erro}
        </p>
      )}

      {/* BOTÕES */}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          onClick={calcular}
          className="rounded-xl bg-pink-500 px-8 py-3 font-bold text-white shadow-[0_4px_0_#be527f] transition hover:-translate-y-1 hover:bg-pink-600"
        >
          Calcular resultado
        </button>

        <button
          onClick={limpar}
          className="rounded-xl border-2 border-pink-300 bg-white px-8 py-3 font-bold text-pink-600 hover:bg-pink-50"
        >
          Limpar
        </button>
      </div>

      {/* RESULTADO */}
      {resultado && (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-pink-400 bg-pink-50 p-6">
          <h3 className="mb-4 text-center font-[Caveat] text-3xl font-bold text-pink-700">
            Resultado da operação
          </h3>

          <div className="flex justify-center">
            <div className="rounded-lg border-x-4 border-pink-400 bg-white p-3">
              <div className={`grid gap-2 ${tamanho === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {resultado.flatMap((linha, i) =>
                  linha.map((valor, j) => (
                    <div
                      key={`${i}-${j}`}
                      className="flex h-12 w-14 items-center justify-center rounded-lg bg-pink-100 font-extrabold text-pink-800 sm:w-16"
                    >
                      {formatNumber(valor)}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EXPLICAÇÃO */}
      <div className="mt-8 rounded-xl bg-pink-100 p-4 text-center text-sm leading-relaxed text-gray-600">
        <h3 className="mb-2 font-bold text-pink-800">
          Relembrando:
        </h3>

        {operacao === 'adicao' && (
          <p>Na adição, somamos os elementos que ocupam a mesma posição nas duas matrizes.</p>
        )}

        {operacao === 'subtracao' && (
          <p>Na subtração, subtraímos os elementos que ocupam a mesma posição nas duas matrizes.</p>
        )}

        {operacao === 'escalar' && (
          <p>Na multiplicação por escalar, multiplicamos todos os elementos da matriz pelo número escolhido.</p>
        )}
      </div>
    </div>
  )
}

export default Matrizes

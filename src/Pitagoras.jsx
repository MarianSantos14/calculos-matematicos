
import { useState } from 'react'

function Pitagoras() {
  const [lado, setLado] = useState('c')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')

  function calcular() {
    setErro('')
    setResultado(null)

    const valores = { a, b, c }
    const ladosNecessarios = ['a', 'b', 'c'].filter(
      item => item !== lado
    )

    for (const item of ladosNecessarios) {
      if (
        valores[item].trim() === '' ||
        !Number.isFinite(Number(valores[item])) ||
        Number(valores[item]) <= 0
      ) {
        setErro('Informe os dois valores positivos corretamente!')
        return
      }
    }

    const A = Number(a)
    const B = Number(b)
    const C = Number(c)

    let valor
    let formula

    if (lado === 'c') {
      valor = Math.sqrt(A ** 2 + B ** 2)
      formula = `c = √(${A}² + ${B}²)`
    }

    if (lado === 'a') {
      if (C <= B) {
        setErro('A hipotenusa precisa ser maior que o cateto B!')
        return
      }

      valor = Math.sqrt(C ** 2 - B ** 2)
      formula = `a = √(${C}² - ${B}²)`
    }

    if (lado === 'b') {
      if (C <= A) {
        setErro('A hipotenusa precisa ser maior que o cateto A!')
        return
      }

      valor = Math.sqrt(C ** 2 - A ** 2)
      formula = `b = √(${C}² - ${A}²)`
    }

    setResultado({ valor, formula })
  }

  function limpar() {
    setA('')
    setB('')
    setC('')
    setResultado(null)
    setErro('')
  }

  const campos = [
    { id: 'a', nome: 'Cateto A', valor: a, setValor: setA },
    { id: 'b', nome: 'Cateto B', valor: b, setValor: setB },
    { id: 'c', nome: 'Hipotenusa C', valor: c, setValor: setC }
  ]

  return (
    <div>
      <h2 className="mb-2 font-[Caveat] text-3xl font-bold text-pink-800 sm:text-4xl text-center">
        Teorema de Pitágoras
      </h2>

      <p className="mb-7 text-sm text-gray-600 text-center">
        Escolha qual lado deseja descobrir e informe os outros dois valores.
      </p>

      {/* DESENHO DO TRIÂNGULO */}
      <div className="mb-7 rounded-2xl bg-pink-50 p-5">
        <div className="mx-auto max-w-xs">
          <svg viewBox="0 0 300 220" className="w-full">
            <polygon
              points="45,180 45,30 255,180"
              fill="#fce7f3"
              stroke="#db6699"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            <path
              d="M45 155 H70 V180"
              fill="none"
              stroke="#9d416c"
              strokeWidth="3"
            />

            <text x="22" y="110" fill="#9d416c" fontSize="21" fontWeight="bold">
              a
            </text>

            <text x="145" y="205" fill="#9d416c" fontSize="21" fontWeight="bold">
              b
            </text>

            <text x="160" y="85" fill="#9d416c" fontSize="21" fontWeight="bold">
              c
            </text>
          </svg>

          <p className="text-center font-[Caveat] text-xl font-bold text-pink-800">
            Triângulo retângulo
          </p>
        </div>
      </div>

      {/* ESCOLHA DO LADO */}
      <div className="mb-7">
        <label className="mb-3 block font-bold text-pink-900">
          Qual lado deseja calcular?
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { id: 'a', nome: 'Cateto A' },
            { id: 'b', nome: 'Cateto B' },
            { id: 'c', nome: 'Hipotenusa C' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setLado(item.id)
                setResultado(null)
                setErro('')
              }}
              className={`rounded-xl border-2 p-3 font-bold transition ${
                lado === item.id
                  ? 'border-pink-500 bg-pink-100 text-pink-800'
                  : 'border-pink-200 text-gray-600 hover:bg-pink-50'
              }`}
            >
              {item.nome}
            </button>
          ))}
        </div>
      </div>

      {/* CAMPOS */}
      <div className="grid gap-4 sm:grid-cols-3">
        {campos.map(campo => (
          <div key={campo.id}>
            <label className="mb-2 block font-[Caveat] text-xl font-bold text-pink-800">
              {campo.nome}
            </label>

            <input
              type="number"
              min="0"
              step="any"
              disabled={lado === campo.id}
              value={lado === campo.id ? '' : campo.valor}
              onChange={e => {
                campo.setValor(e.target.value)
                setResultado(null)
              }}
              placeholder={
                lado === campo.id ? 'A calcular...' : 'Digite o valor'
              }
              className="w-full rounded-xl border-2 border-pink-200 bg-white p-3 font-bold text-pink-800 outline-none focus:border-pink-500 disabled:bg-pink-100"
            />
          </div>
        ))}
      </div>

      {/* FÓRMULA */}
      <div className="mt-7 rounded-xl bg-pink-50 p-5 text-center">
        <p className="mb-2 font-bold text-pink-800">
          Fórmula do Teorema de Pitágoras:
        </p>

        <p className="text-3xl font-black text-pink-600">
          a² + b² = c²
        </p>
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
          Calcular lado
        </button>

        <button
          onClick={limpar}
          className="rounded-xl border-2 border-pink-300 px-8 py-3 font-bold text-pink-600 hover:bg-pink-50"
        >
          Limpar
        </button>
      </div>

      {/* RESULTADO */}
      {resultado && (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-pink-400 bg-pink-50 p-6">
          <h3 className="mb-4 text-center font-[Caveat] text-3xl font-bold text-pink-700">
            Resultado
          </h3>

          <p className="text-center text-lg font-bold text-pink-800">
            {resultado.formula}
          </p>

          <p className="mt-3 text-center text-4xl font-black text-pink-600">
            {lado} = {Number(resultado.valor.toFixed(6))}
          </p>

          <p className="mt-3 text-center text-sm text-gray-600">
            Cálculo realizado com sucesso!
          </p>
        </div>
      )}

      {/* EXPLICAÇÃO */}
      <div className="mt-8 rounded-xl bg-pink-100 text-center p-4 text-sm leading-relaxed text-gray-600">
        <h3 className="mb-2 font-bold text-pink-800">
          Relembrando:
        </h3>

        <p>
          O Teorema de Pitágoras estabelece que a soma dos quadrados
          dos catetos é igual ao quadrado da hipotenusa.
        </p>

        <p className="mt-2">
          A hipotenusa é sempre o maior lado do triângulo retângulo
          e fica oposta ao ângulo de 90°.
        </p>
      </div>
    </div>
  )
}

export default Pitagoras

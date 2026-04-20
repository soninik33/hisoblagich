import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { qoshish, ayirish, ochirish, tilOzgartirish } from '../slices/counterSlice'

const Counter = () => {

  const harakat = useDispatch()
  const son = useSelector((state => state.counter.sanash))
  const lang = useSelector((state => state.counter.til))

  const matn = {
    uz: {
      sarlavha: 'Hozirgi Hisob',
      ochirish: "O'chirish",
      til: '🇷🇺 RU'
    },
    ru: {
      sarlavha: 'Текущий счет',
      ochirish: 'Удалить',
      til: '🇺🇿 UZ'
    }
  }

  return (
    <div className="backdrop-blur-xl bg-slate-800/50 p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] border border-slate-700/50 flex flex-col items-center gap-8 transition-all duration-500 hover:shadow-[0_8px_40px_0_rgba(0,0,0,0.5)] hover:border-slate-600/50 relative">
      
      <button 
        onClick={() => harakat(tilOzgartirish())}
        className="absolute top-4 right-4 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border border-slate-600/50 backdrop-blur-md"
      >
        {matn[lang].til}
      </button>

      <div className="text-center space-y-2 mt-2">
        <h2 className="text-slate-400 text-sm font-medium tracking-widest uppercase">{matn[lang].sarlavha}</h2>
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full"></div>
          <h1 className="relative text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 tabular-nums tracking-tight">
            {son}
          </h1>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full">
        <div className="flex items-center gap-4 w-full">
          <button 
            onClick={() => harakat(ayirish())}
            className="flex-1 group relative overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 p-4 transition-all duration-300 hover:bg-slate-700 hover:border-slate-500 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-rose-500/10 to-rose-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative text-rose-400 font-semibold text-xl block text-center">-</span>
          </button>

          <button 
            onClick={() => harakat(qoshish())}
            className="flex-1 group relative overflow-hidden rounded-2xl bg-blue-600 border border-blue-500 p-4 transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative text-white font-semibold text-xl block text-center">+</span>
          </button>
        </div>

        <button 
          onClick={() => harakat(ochirish())}
          className="w-full group relative overflow-hidden rounded-2xl bg-red-500/10 border border-red-500/20 p-3 transition-all duration-300 hover:bg-red-500/20 hover:border-red-500/40 active:scale-95 mt-2"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <span className="relative text-red-400 font-medium text-sm tracking-widest uppercase block text-center">{matn[lang].ochirish}</span>
        </button>
      </div>

    </div>
  )
}

export default Counter
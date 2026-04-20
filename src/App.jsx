import React from 'react'
import Counter from './components/Counter'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-purple-600/20 blur-[120px]"></div>
        <div className="absolute -bottom-[40%] -right-[20%] w-[70%] h-[70%] rounded-full bg-blue-600/20 blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md">
        <Counter/>
      </div>
    </div>
  )
}

export default App

export default function Page() {
 const cards = ['Money Engine','Disciplina Total','Reparações de Elite','Presença Magnética','IRS Sem Stress','Investir do Zero']
 return (
  <main className="min-h-screen bg-black text-white p-8">
   <header className="max-w-6xl mx-auto flex justify-between items-center py-6 border-b border-zinc-900">
    <h1 className="text-2xl font-bold uppercase">Universidade Pai Ausente</h1>
    <a href="#" className="btn bg-white text-black">Entrar Agora</a>
   </header>
   <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center py-24">
    <div>
      <p className="text-zinc-500">Para quem cresceu sem mapa</p>
      <h2 className="text-6xl font-bold my-6">Cresceste Sem Guia.<br/>Agora Torna-te Imparável.</h2>
      <p className="text-zinc-300 text-lg mb-8">Aprende dinheiro, impostos, liderança pessoal, reparações, presença e competências reais.</p>
      <a href="#" className="btn bg-white text-black">Subscrever €14,99</a>
    </div>
    <div className="rounded-3xl min-h-[380px] bg-zinc-900 border border-zinc-800"></div>
   </section>
   <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 py-8">
    {cards.map((c,i)=>(
      <div key={i} className="p-6 rounded-3xl border border-zinc-800 bg-zinc-900">
        <h3 className="text-xl font-bold">{c}</h3>
        <p className="text-zinc-400 mt-2">Módulo premium</p>
      </div>
    ))}
   </section>
   <section className="max-w-6xl mx-auto text-center py-20">
    <p className="text-zinc-500">1.247 membros ativos · 93 cidades</p>
    <h3 className="text-5xl font-bold my-6">O teu passado explica-te.<br/>Não te define.</h3>
    <a href="#" className="btn bg-white text-black">Entrar na Universidade</a>
   </section>
  </main>
 )
}

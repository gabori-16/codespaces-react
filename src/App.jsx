export default function PaginaSemantica() {
return (
  <div>
    <Headers>
      <h1>Meu site</h1>
      <p> Exemplo de tags  semânticas com React</p>
    </Headers>

      <nav>
        <a href="#">Início</a> | <a href="#">Sobre</a> | <a href="#">Contato</a>
      </nav>

      <main>
        <section>
        <h2>Seção Principal</h2>
        <p>Aqui fica o conteúdo principal da página. </p>
        </section>

        <article>
          <h2>Notícia</h2>
          <p>Este artigo mostra um conteúdo independente.</p>
        </article>

        <aside>
         <h3> Informação extra</h3>
         <p>Esse espaço pode mostrar avisos ou links auxiliares. </p>
        </aside>
      </main>






  </div>
)

}
]
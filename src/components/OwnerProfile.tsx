import { CtaButton } from "./CtaButton";

export function OwnerProfile() {
  return <section className="owner-section shell" id="valdemar" aria-labelledby="owner-title">
    <figure className="owner-photo"><img src="/images/valdemar-projeto-raiz.webp" alt="Valdemar, proprietário da Projeto Raiz, sentado em um banco de madeira" width="1100" height="1467" loading="lazy" decoding="async"/><figcaption>Valdemar · Proprietário da Projeto Raiz</figcaption></figure>
    <div className="owner-copy">
      <p className="eyebrow">CONHEÇA QUEM ESTÁ À FRENTE</p>
      <h2 id="owner-title">Valdemar.<br/><em>O nome por trás da Projeto Raiz.</em></h2>
      <p>Em 1987, minha mãe, Raimunda, me apresentou ao Liceu de Artes e Ofícios, no Pelourinho, em Salvador, na Bahia. Ela queria que eu aprendesse um ofício, uma profissão. Foi ali que me apaixonei pela marcenaria. Estudei no Liceu por cerca de dois anos. Depois, segui os estudos em outras escolas e continuei trabalhando em marcenarias, onde fui conhecendo cada vez mais o ofício.</p>
      <p>Em 1993, ingressei no Exército Brasileiro. Durante quatro anos, servi como militar e trabalhei na marcenaria centenária do quartel. Aprendi muito ali.</p>
      <p>Depois desses quatro anos, vim para São Paulo. Trabalhei por um tempo com marcenaria e, mais tarde, passei a atuar em outras áreas, como vendas e compras. No fim de 2002, voltei à marcenaria, trabalhando com móveis de madeira maciça.</p>
      <p>Em 2019, eu já respirava marcenaria em tempo integral. Passei a trabalhar em grandes projetos e fui me especializando em executá-los do início ao fim.</p>
      <figure className="owner-card"><img src="/images/valdemar-carteirinha-liceu-1988.webp" alt="Carteirinha escolar de Valdemar, de 1988, da Escola Liceu de Artes e Ofícios, em Salvador" width="1125" height="800" loading="lazy" decoding="async"/><figcaption>Carteirinha de estudante do Liceu de Artes e Ofícios · Salvador, 1988</figcaption></figure>
      <div className="owner-signoff"><strong>Valdemar</strong><span>PROPRIETÁRIO · PROJETO RAIZ</span></div>
      <CtaButton label="Conversar sobre meu projeto" placement="owner"/>
    </div>
  </section>;
}

import { CtaButton } from "./CtaButton";

export function OwnerProfile() {
  return <section className="owner-section shell" id="valdemar" aria-labelledby="owner-title">
    <figure className="owner-photo"><img src="/images/valdemar-projeto-raiz.webp" alt="Valdemar, proprietário da Projeto Raiz, sentado em um banco de madeira" width="1100" height="1467" loading="lazy" decoding="async"/><figcaption>Valdemar · Proprietário da Projeto Raiz</figcaption></figure>
    <div className="owner-copy">
      <p className="eyebrow">CONHEÇA QUEM ESTÁ À FRENTE</p>
      <h2 id="owner-title">Valdemar.<br/><em>O nome por trás da Projeto Raiz.</em></h2>
      <p>“Você tem que ter uma profissão.” Foi assim que Raimunda, sua mãe, levou Valdemar em 1987 ao Liceu de Artes e Ofícios, a escola de marcenaria que fica no Pelourinho, no Centro Histórico de Salvador. Ali ele se apaixonou pelo ofício e, no ano seguinte, começou sua formação.</p>
      <p>Em 1993, foi convocado pelas Forças Armadas, onde serviu por quatro anos. No quartel havia uma marcenaria grande e muito antiga, e foi lá que seguiu aprendendo com outros profissionais.</p>
      <p>Em junho de 1997, chegou a São Paulo. Trabalhou em outras marcenarias, depois foi para as vendas, sua segunda paixão, e esse foi o passo para abrir a primeira empresa. Assim nasceu a Projeto Raiz, guiada por meta, prazo, plano, estratégia, consistência e foco. Hoje, com sua equipe, Valdemar desenvolve projetos em madeira maciça, da criação de novos ambientes à renovação de espaços existentes.</p>
      <div className="owner-signoff"><strong>Valdemar</strong><span>PROPRIETÁRIO · PROJETO RAIZ</span></div>
      <CtaButton label="Conversar sobre meu projeto" placement="owner"/>
    </div>
  </section>;
}

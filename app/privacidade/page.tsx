import { business, demo } from "../../config/business";
import { analyticsEnabled, formMode } from "../../config/integrations";
import { seo } from "../../lib/seo";
import { place } from "../../components/Common";
import { Placeholder } from "../../components/ui/Card";

export const metadata = seo(
  "/privacidade",
  "Política de privacidade",
  `Como o site da ${business.name} trata dados pessoais e cookies.`,
);

export default function Privacy() {
  return (
    <section className="section wrap">
      <h1>Política de privacidade</h1>
      <div className="prose">
        {demo ? (
          <p className="lead">
            Este site é uma demonstração não oficial. Ele não recebe os dados do
            formulário e não usa cookies de medição.
          </p>
        ) : (
          <p className="lead">
            Quais dados este site usa, para quê e como você pode pedir acesso ou
            exclusão, conforme a Lei Geral de Proteção de Dados (Lei
            13.709/2018).
          </p>
        )}

        <h2>Formulário de contato</h2>
        {formMode === "simulado" && (
          <p>
            O envio é simulado. Nome, telefone e mensagem ficam só na tela e
            somem quando você fecha a página.
          </p>
        )}
        {formMode === "ativo" && (
          <p>
            Nome, telefone e mensagem são usados só para responder ao seu
            contato. O envio passa pelo serviço Web3Forms, que entrega a
            mensagem no e-mail da barbearia.
          </p>
        )}
        {formMode === "indisponivel" && (
          <p>Este site não tem formulário ativo no momento.</p>
        )}

        <h2>Cookies e medição de visitas</h2>
        {analyticsEnabled ? (
          <p>
            Usamos o Google Analytics para contar visitas, cliques em telefone
            ou WhatsApp e envios do formulário. Ele só é ativado se você aceitar
            no aviso de cookies. Para mudar de ideia, use “Preferências de
            cookies” no rodapé. A sua escolha fica salva neste navegador.
          </p>
        ) : (
          <p>Nenhuma ferramenta de medição está ativa.</p>
        )}

        <h2>Serviços de terceiros</h2>
        <p>
          O mapa do Google só carrega quando você toca em “Carregar mapa”. A
          partir daí, assim como ao abrir links externos, valem as regras de
          privacidade desses serviços. A empresa que hospeda o site pode
          registrar dados técnicos de acesso, como o endereço IP.
        </p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir confirmação, acesso, correção ou exclusão dos seus
          dados pelos canais de contato da barbearia.
        </p>

        <h2>Responsável</h2>
        <p>
          {business.name}, {business.address}, {place}.
        </p>
        {demo && (
          <div style={{ marginTop: "1.5rem" }}>
            <Placeholder label="A definir antes da versão oficial">
              E-mail para pedidos de privacidade, prazo de guarda das mensagens
              e revisão deste texto pelo responsável.
            </Placeholder>
          </div>
        )}
      </div>
    </section>
  );
}

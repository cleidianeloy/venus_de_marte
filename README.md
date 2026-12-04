# Vênus de Marte

Portfólio digital da artista multimídia Vênus de Marte, criado para reunir sua trajetória, seus projetos, sua agenda e seus canais de contato em um único espaço.

O site combina uma navegação simples com uma identidade visual inspirada nos figurinos e materiais presentes no universo da artista. Texturas, formas geométricas e linhas ajudam a expressar sua confiança e ousadia, equilibrando leveza e sofisticação com uma estética punk e underground.

> **Status:** site público com front-end e API de contato implementados. Um painel administrativo para gerenciamento de conteúdo está planejado para uma próxima etapa.

## Acesse

- **Site publicado:** [Vênus de Marte](https://venus-de-marte.onrender.com/)
- **Prototipo no Figma:** [Figma](https://www.figma.com/design/Hgfgarp81nTVl6uMEkIFRe/V%C3%AAnus-de-Marte?node-id=0-1&t=sAJOvWe0Dfup7kFZ-1)


## Páginas

- **Capa:** logotipo centralizado e imagens da artista e de sua banda.
- **Sobre:** apresentacao da artista e de seu trabalho.
- **Projetos:** cards com imagens e descricoes dos trabalhos.
- **Agenda:** exibicao dos proximos eventos e mensagem quando nao ha eventos futuros.
- **Contato:** formulario conectado a uma API, links para redes sociais e players incorporados do Spotify e YouTube.

![Screenshots das páginas](assets/screenschots/screenshot.png)
 

## O projeto

O portfólio funciona como um hub central de informações sobre a artista: apresenta sua trajetória, reúne seus projetos, divulga eventos futuros e facilita o contato com o público.

Além da experiência visual, o projeto considera boas praticas de acessibilidade, desempenho e SEO. A estrutura HTML inclui título, descrição e URL canonica, além de integração com o Google Tag Manager.

## Funcionalidades

- **Navegacao por secoes:** menu criado a partir das secoes da pagina.
- **Conteudo visual:** imagens hospedadas e otimizadas pelo Cloudinary.
- **Formulário:** Comunicação com o servidor para envio de emails, com o Resend.


## Minha atuacao

Neste projeto, fui responsavel pela concepcao e pela implementacao do portfolio, incluindo:

- idealizacao da experiencia e prototipacao no Figma;
- desenvolvimento da interface e dos componentes do front-end;
- implementacao do back-end para receber o formulario e enviar mensagens por e-mail;
- integracao do Google Tag Manager para apoiar a analise de interacoes;


O front-end foi desenvolvido com cuidados voltados a acessibilidade, qualidade de desempenho e SEO, usando uma estrutura de componentes, estilos responsivos e servicos externos para imagens e conteudos incorporados.

### Analytics (GTM & GA4)

A aplicação utiliza o **Google Tag Manager** (`GTM-MDTCR6RF`) como camada de gerenciamento de tags para disparo de eventos no **Google Analytics 4 (GA4)**.:

| Evento | Interacao observada |
| --- | --- |
| `page_view` | Navegação entre rotas |
| `contact_social_media` | Links de redes sociais acessados |
| `email_submit` | Envios do formulario de contato |
| `menu` | Secoes acessadas pela navegacao |
| `projects` | Interacoes com projetos do portfolio |

Esses dados podem ajudar a entender quais areas despertam mais interesse e como o publico utiliza o site. A coleta e o envio para o Google Analytics dependem da configuracao publicada no container do GTM.

## Tecnologias

### Front-end

- React 19;
- TypeScript;
- Vite;
- Sass e Bootstrap Grid;
- Font Awesome;
- Axios;
- Fancybox;

### Back-end

- Node.js;
- Express;
- Resend;
- Jest;
- Supertest.

### Servicos e integracoes

- Cloudinary para hospedagem e otimizacao de imagens;
- Google Tag Manager para gerenciamento de rastreamento;
- Spotify e YouTube para conteudo incorporado;
- Render para publicacao do site e da API.

## Arquitetura

O front-end apresenta o conteudo e envia os dados do formulario para a API. O back-end valida os campos, aplica limite de requisicoes e encaminha a mensagem usando o Resend.

```text
Navegador
  |-- Site React publicado no Render
  |-- Imagens servidas pelo Cloudinary
  |-- Rastreamento gerenciado pelo Google Tag Manager
  `-- Formulario -> API Express -> Resend -> e-mail
```

O projeto atual nao possui um painel administrativo. A agenda e os projetos sao mantidos no codigo do front-end.

## Estrutura do repositorio

```text
venus_de_marte/
|-- front-end/
|   |-- public/
|   `-- src/
|       |-- components/
|       |-- pages/
|       |-- styles/
|       `-- utils/
`-- back-end/
    |-- controllers/
    |-- tests/
    `-- utils/
```

## Executar localmente

O front-end e o back-end possuem dependencias e comandos proprios. Execute os comandos dentro da pasta correspondente.

### Front-end

```bash
cd front-end
npm install
npm run dev
```

Comandos disponiveis:

```bash
npm run lint
npm run build
npm run preview
```

Mais detalhes: [README do front-end](front-end/README.md).

### Back-end

Crie um arquivo `.env` dentro de `back-end/` com as variaveis necessarias:

```env
PORT=3000
RESEND_API_KEY=sua_chave_resend
EMAIL_TEST=seu_email_de_teste
```

Nao compartilhe nem versione chaves privadas. Para iniciar a API:

```bash
cd back-end
npm install
npm start
```

## Testes

A suite existente utiliza Jest e Supertest para validar a API de contato. Os testes cobrem:

- envio bem-sucedido de uma mensagem;
- limitacao de requisicoes por IP;
- campo de e-mail ausente;
- campo de nome ausente;
- campo de mensagem ausente;
- todos os campos ausentes;
- formato invalido de e-mail;
- nome ou mensagem vazios ou compostos apenas por espacos.

Execute os testes com:

```bash
cd back-end
npm test
```

Os testes de sucesso chamam o Resend. Por isso, devem ser executados levando em conta o possivel envio de e-mails.

## Proximos passos

- criar um painel administrativo, ou CMS proprio, para que a artista atualize agenda, projetos e outras informacoes sem alterar o codigo;
- definir e implementar o armazenamento de conteudo necessario ao CMS;
- usar MongoDB para guardar os dados necessários do projeto;
- automatizar testes do front-end;
- registrar os resultados do Lighthouse e revisar periodicamente desempenho, acessibilidade e SEO;

## Creditos e uso de conteudo

As fotografias de minha autoria devem ser identificadas nos materiais em que aparecem. O conteudo artistico pertence a artista; marcas, plataformas e demais materiais de terceiros pertencem aos respectivos titulares.

A reutilizacao de fotografias, textos, identidade visual ou outros materiais deste projeto depende da autorizacao de seus respectivos responsaveis.

## Contato

- **Desenvolvimento:** CLeidiane Eloy - cleidianeloy@hotmail.com
- **Artista:** Vênus de Marte - https://www.instagram.com/venusdemartemusic/

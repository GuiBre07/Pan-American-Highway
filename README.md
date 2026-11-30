<p align="center">
  <img src=".docs/.assets/readme/capa.svg" alt="Pan-American Highway. Toda estrada tem uma história para contar. Um avião percorre a rota Bariloche, Vancouver, Boston e Nova York." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-D8125B?style=flat-square&logo=html5&logoColor=F3EFE7" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-D8125B?style=flat-square&logo=css&logoColor=F3EFE7" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-D8125B?style=flat-square&logo=javascript&logoColor=F3EFE7" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-2C2E39?style=flat-square&logo=nodedotjs&logoColor=F3EFE7" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-2C2E39?style=flat-square&logo=express&logoColor=F3EFE7" alt="Express">
  <img src="https://img.shields.io/badge/MySQL-2C2E39?style=flat-square&logo=mysql&logoColor=F3EFE7" alt="MySQL">
  <img src="https://img.shields.io/badge/Chart.js-D8125B?style=flat-square&logo=chartdotjs&logoColor=F3EFE7" alt="Chart.js">
</p>

<br>

<table>
  <tr>
    <td width="62%" valign="top">
      <h2>Sobre o projeto</h2>
      <p>O <b>Pan-American Highway</b> é um diário de viagem na web. Cada pessoa cadastra os destinos que já visitou, dá uma nota para os pontos turísticos de cada um e escreve o que quer lembrar dali.</p>
      <p>A ideia nasceu depois que perdi fotos ao trocar de celular. Percebi que as histórias das minhas viagens não podiam ficar soltas na galeria, então criei um lugar para guardá-las.</p>
      <p>O projeto foi desenvolvido como trabalho de faculdade na SPTech.</p>
    </td>
    <td width="38%" valign="top">
      <br>
      <blockquote>
        <p><i>“Viajar não é só tirar fotos, é guardar memórias.”</i></p>
      </blockquote>
      <p><sub>Tudo o que aparece no site pertence a quem fez o login. Não há feed, ranking nem comparação com outros viajantes.</sub></p>
    </td>
  </tr>
</table>

<br>

<p align="center">
  <img src=".docs/.assets/readme/paradas.png" alt="Quatro polaroids sobre uma estrada tracejada: Bariloche, Argentina, 8 dias, 5 estrelas; Vancouver, Canadá, 2 meses, 5 estrelas; Boston, EUA, 21 dias, 4 estrelas; Nova York, EUA, 4 dias, 4 estrelas." width="100%">
</p>

<p align="center"><img src=".docs/.assets/readme/faixa.png" alt="" width="100%"></p>

## Funcionalidades

<p align="center">
  <img src=".docs/.assets/readme/carimbos.png" alt="Página de passaporte com quatro carimbos: Destinos, com país, cidade e tempo de estadia; Notas de 1 a 5 para cada ponto turístico, editáveis depois; Memórias de até 500 caracteres por avaliação; Painéis com a jornada inteira e um país de cada vez, feitos com Chart.js." width="100%">
</p>

<p align="center"><img src=".docs/.assets/readme/faixa.png" alt="" width="100%"></p>

## Como executar

Você vai precisar do [Node.js](https://nodejs.org/) e do [MySQL](https://dev.mysql.com/downloads/) com o MySQL Workbench.

### 1. Baixe o projeto

```bash
git clone https://github.com/GuiBre07/Pan-American-Highway.git
cd Pan-American-Highway/site-projeto
npm install
```

### 2. Crie o banco de dados

Abra o arquivo [`Banco de dados/PanAmerican.sql`](Banco%20de%20dados/PanAmerican.sql) no MySQL Workbench e execute o script inteiro. Ele cria o banco `PanAmerican`, as quatro tabelas e dois usuários de acesso: `PanAmerican_insert`, para gravar, e `PanAmerican_select`, para consultar.

> **Atenção:** o script começa com `DROP DATABASE IF EXISTS PanAmerican`. Se o banco já existir, todas as contas, destinos e avaliações serão apagados.

### 3. Conecte o site ao banco

O arquivo `site-projeto/.env.dev` já vem no repositório. Abra e troque só o que for diferente no seu computador:

| Variável | O que colocar |
| --- | --- |
| `DB_USER` e `DB_PASSWORD` | Um usuário que possa gravar, como o `PanAmerican_insert`, e a senha dele |
| `DB_USER_SELECT` e `DB_PASSWORD_SELECT` | Um usuário que possa consultar, como o `PanAmerican_select`, e a senha dele |
| `DB_PORT` | A porta do seu MySQL, geralmente `3306` |
| `APP_PORT` | A porta em que o site vai abrir. O padrão é `3333` |

Deixe `AMBIENTE_PROCESSO=desenvolvimento` como está.

### 4. Ligue o servidor

```bash
npm start
```

Quando o letreiro do Pan-American aparecer no terminal, abra [`http://localhost:3333`](http://localhost:3333) no navegador.

Se for mexer no código, use `npm run dev`: o servidor reinicia sozinho a cada arquivo salvo.

<details>
<summary><b>Deu erro? Veja o que pode ser</b></summary>
<br>

| Mensagem no terminal | O que fazer |
| --- | --- |
| `ECONNREFUSED` | O MySQL não está rodando ou a `DB_PORT` está errada. Ligue o MySQL e confira a porta. |
| `Access denied for user` | O usuário ou a senha do `.env.dev` não batem com os do MySQL. |
| `AMBIENTE NÃO CONFIGURADO EM .env` | Confira se o `.env.dev` tem `AMBIENTE_PROCESSO=desenvolvimento`. |
| `Unknown database 'PanAmerican'` | O script do passo 2 ainda não foi executado. |

</details>

<p align="center"><img src=".docs/.assets/readme/faixa.png" alt="" width="100%"></p>

## Arquitetura

<p align="center">
  <img src=".docs/.assets/readme/estrada.png" alt="O caminho de um dado, do clique até o banco: Páginas em HTML, CSS e JS, depois Rotas do Express, Controllers com validação, Models com as consultas SQL e, por fim, o MySQL." width="100%">
</p>

<p align="center"><img src=".docs/.assets/readme/faixa.png" alt="" width="100%"></p>

## Documentos do projeto

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://trello.com/b/uRYfn4g6/pan-american-highway"><b>Quadro de tarefas</b></a><br>
      <sub>Trello</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://bandteccom-my.sharepoint.com/:w:/g/personal/guilherme_rosa_sptech_school/cQpe088RKvF0S7VkCGethIbpEgUBYzztrIFlHV_gej-WGycmfQ"><b>Documentação</b></a><br>
      <sub>Word</sub>
    </td>
    <td align="center" width="33%">
      <a href="https://bandteccom-my.sharepoint.com/:w:/g/personal/guilherme_rosa_sptech_school/cQpc6D7UZdObRYrIs9NN9P3REgUBykrBomfbd42vHUprkSjCpw"><b>Diário de prompts</b></a><br>
      <sub>Word</sub>
    </td>
  </tr>
</table>

<br>

<p align="center">
  Desenvolvido por <b>Guilherme Rosa</b> (<a href="https://github.com/GuiBre07">@GuiBre07</a>)
</p>

<p align="center"><sub>
  Código sob licença MIT. As fotos são das minhas próprias viagens.
</sub></p>

<p align="center">
  <img src=".docs/.assets/readme/rodape.png" alt="Viajar não é só tirar fotos, é guardar memórias. Feito em São Paulo, com as fotos e as histórias de cada parada." width="100%">
</p>

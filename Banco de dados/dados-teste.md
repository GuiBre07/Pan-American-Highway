# Dados de teste (ambiente local)

Recriados via API em 29/11/2026 (o banco tinha sido recriado com a coluna `sigla` de 3 letras e estava vazio), com a API rodando em http://localhost:3333.

## Usuário de teste (tabelas `cadastro` + `login`)

| Campo | Valor |
|-------|-------|
| Nome  | Usuario Teste |
| Email / login | teste@panamerican.com |
| CPF   | 12345678901 |
| Senha | Teste@123 |
| idCadastro | 1 |

## Destinos de teste (tabela `destino`)

| idDestino | País | Sigla | Cidade | Tempo de estadia |
|-----------|------|-------|--------|------------------|
| 1 | Peru | PER | Cusco | 5 dias |
| 2 | Chile | CHL | Santiago | 4 dias |
| 3 | Japão | JPN | Tóquio | 6 dias |
| 4 | Japão | JPN | Kyoto | 4 dias |
| 5 | Itália | ITA | Roma | 5 dias |
| 6 | Itália | ITA | Florença | 3 dias |
| 7 | Marrocos | MAR | Marrakech | 4 dias |
| 8 | Marrocos | MAR | Fez | 2 dias |
| 9 | Austrália | AUS | Sydney | 7 dias |
| 10 | Austrália | AUS | Melbourne | 3 dias |
| 11 | Canadá | CAN | Vancouver | 10 dias |
| 12 | Canadá | CAN | Toronto | 3 dias |

## Avaliações de teste (tabela `comentario`, criadas pela tela)

| Destino | Ponto turístico | Nota |
|---------|-----------------|------|
| Cusco | Machu Picchu | 4 (editada várias vezes nos testes) |
| Cusco | Vale Sagrado | 5 |
| Cusco | Pão d'Açúcar inca | 4 (criada no teste da versão simplificada) |
| Tóquio | Templo Senso-ji | 5 (jan 2026) |
| Tóquio | Cruzamento de Shibuya | 4 (jan 2026) |
| Kyoto | Fushimi Inari | 5 (fev 2026) |
| Kyoto | Bosque de Arashiyama | 4 (fev 2026) |
| Roma | Coliseu | 5 (abr 2026) |
| Roma | Fontana di Trevi | 4 (abr 2026) |
| Florença | Galleria degli Uffizi | 4 (mai 2026) |
| Florença | Ponte Vecchio | 3 (mai 2026) |
| Marrakech | Jardim Majorelle | 5 (jun 2026) |
| Marrakech | Praça Jemaa el-Fna | 3 (jun 2026) |
| Fez | Medina de Fez | 4 (jul 2026) |
| Sydney | Opera House | 5 (ago 2026) |
| Sydney | Bondi Beach | 4 (ago 2026) |
| Melbourne | Great Ocean Road | 5 (set 2026) |
| Vancouver | Stanley Park | 5 (out 2026) |
| Vancouver | Granville Island | 4 (out 2026) |
| Toronto | CN Tower | 3 (nov 2026) |

> As avaliações dos destinos 3 a 12 foram criadas pela API (que grava a data de hoje) e depois tiveram o `dtAvaliacao` ajustado para o dia 15 do mês indicado, para o gráfico "Avaliações por mês" ter dados ao longo do ano.

> Use apenas para testes locais. Não reutilize essa senha em nada real.

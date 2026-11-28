# Certificate Automation

Demonstração independente de uma solução de automação administrativa para preparação, revisão e emissão em lote de certificados. Desenvolvida para o portfólio com apoio de inteligência artificial e dados fictícios.

> O projeto corporativo que motivou este trabalho surgiu de uma necessidade real de reduzir atividades repetitivas na emissão de certificados. Este repositório não contém código, modelos, dados de colaboradores ou documentos da empresa. Os certificados gerados não têm validade oficial.

## Problema e objetivo

A emissão manual exige conferir informações de participantes, preencher campos repetidos e preparar documentos individualmente. A solução busca centralizar essas etapas, reduzir retrabalho e diminuir o risco de erros de preenchimento.

## Demonstração local

1. Baixe ou clone o repositório e mantenha os arquivos juntos na mesma pasta.
2. Abra `index.html` em um navegador moderno. Não é necessário instalar dependências.
3. Em **Preparar**, filtre e selecione participantes fictícios.
4. Em **Revisar**, edite os campos ou use **Aplicar para todos** para alterar curso, data ou carga horária dos selecionados.
5. Corrija eventuais pendências. O sistema bloqueia a emissão enquanto houver informações inválidas na seleção.
6. Em **Gerar**, confira os certificados e use **Imprimir / salvar PDF**. O navegador permite salvar um único PDF com uma página por participante. A exportação JSON é opcional.

A demonstração funciona em memória: alterações não são persistidas após recarregar a página. Não há emissão oficial, assinatura digital, envio de e-mail ou geração de arquivos individuais no Google Drive nesta versão.

## Integração opcional com Google Workspace

O arquivo `Code.gs` demonstra como extrair participantes de uma planilha Google de teste. Crie uma aba `Participantes` com os cabeçalhos `id`, `name`, `course`, `date`, `hours` e registros fictícios. Em Extensões → Apps Script, cole o código, salve e recarregue a planilha. No menu **Certificados demo**, selecione **Exportar participantes**, copie o JSON apresentado para um arquivo `.json` e importe no painel.

Exemplo de formato aceito (também aceita um array diretamente):

```json
{"participants":[{"id":"DEMO-01","name":"Pessoa Fictícia","course":"Automação","date":"2026-11-20","hours":8}]}
```

O script apenas lê a planilha ativa e apresenta o JSON. Não grava arquivos no Drive. A integração não foi executada em uma conta Google neste ambiente.

## Arquitetura

```text
Google Sheets de teste (opcional) -> Apps Script -> JSON
Dados fictícios locais --------------------------> JSON / JavaScript
                                                       |
                                               seleção de registros
                                                       |
                                           validação + revisão em lote
                                                       |
                                            HTML imprimível / PDF local
```

| Arquivo | Responsabilidade |
|---|---|
| `index.html` e `style.css` | Interface e layout de impressão |
| `dashboard.js` | Controle das etapas, filtros e revisão |
| `certificate.js` | Validação de dados e regras de emissão |
| `sample-data.js` | Base sintética de participantes |
| `Code.gs` | Exemplo de integração com Google Sheets |
| `test_certificate.js` | Testes automatizados das regras de negócio |

## Inteligência artificial e desenvolvimento

Utilizei IA como apoio para estruturar a solução, explorar alternativas de automação, desenvolver código, investigar falhas e definir validações. Esta demonstração não utiliza um modelo de IA durante a execução. A automação é baseada em regras determinísticas.

## Desafios técnicos

- Separar seleção, revisão e geração de documentos.
- Evitar emissão com campos incompletos, datas inválidas ou registros duplicados.
- Aplicar dados em lote sem modificar participantes não selecionados.
- Manter o layout de impressão separado da interface operacional.
- Integrar dados de planilhas sem expor informações corporativas.

## Impacto e minha participação

O projeto foi motivado pela necessidade de simplificar a emissão de certificados e reduzir atividades repetitivas. Minha atuação envolveu o desenvolvimento de uma solução baseada nas necessidades do processo, com apoio de IA e tecnologias do Google Workspace. Não apresento ganhos quantitativos de produtividade sem uma medição verificável.

## Testes

Com Node.js 18 ou superior instalado, execute:

```bash
node --test test_certificate.js
```

Os testes verificam validação de campos, datas, carga horária, identificadores, aplicação em lote e bloqueio de emissões inválidas.

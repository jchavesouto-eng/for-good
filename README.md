# For Good

**Pequenos cuidados. Todos os dias.**

O For Good é um app web para cultivar hábitos, acompanhar a hidratação e registrar reflexões sobre a própria jornada. A proposta é incentivar o cuidado pessoal com uma interface acolhedora, no ritmo de cada pessoa.

Projeto desenvolvido no **Grupo de Estudos e Pesquisa (GEP) "Criando meu Primeiro Projeto Web"**, da Universidade Christus, com React, TypeScript e Vite.

## Páginas e navegação

A aplicação tem quatro páginas, acessíveis pelo menu principal. Os cartões da página inicial também levam às respectivas funcionalidades.

| Página | Rota | O que oferece |
| --- | --- | --- |
| Boas-vindas | `/#inicio` | Apresentação, ilustração botânica e botão **Começar minha jornada** |
| Meus hábitos | `/#habitos` | Cadastro de hábitos, conclusões e acompanhamento da constância |
| Minha água | `/#agua` | Meta diária, registro de consumo e histórico de hidratação |
| Meu diário — Celebre seu processo | `/#diario` | Reflexões, sentimentos e anotações organizadas por dia |

A navegação usa o fragmento da URL (`#`), sem biblioteca de roteamento. É possível abrir diretamente uma dessas rotas, recarregar a página e usar os botões de voltar e avançar do navegador.

## Funcionalidades

### Boas-vindas e identidade visual

- Página de entrada com a mensagem **“Seja bem-vindo. Floresça no seu tempo.”**.
- Botão para começar pelos hábitos e atalhos para água e diário.
- Logo, ícones e ilustração em SVG, com verde-claro e lavanda.
- Tema claro, fundo suave e layout adaptado a computador e celular.
- Foco visível, campos com rótulos, mensagens de estado acessíveis e respeito à preferência de movimento reduzido.

### Meus hábitos

- Cadastro com nome, descrição opcional e frequência diária ou semanal.
- Marcar e desmarcar conclusões.
- Resumo com data, quantidade de hábitos concluídos e anel de progresso.
- Filtros para todos, pendentes e concluídos.
- Sequência de dias consecutivos nos hábitos diários.
- Histórico dos últimos sete dias em cada hábito.
- Exclusão de um hábito e de seu histórico, mediante confirmação.

Os hábitos diários voltam a ficar pendentes no dia seguinte. Os semanais contam como concluídos dentro da semana atual, que começa no **domingo**. As conclusões anteriores permanecem no histórico.

### Minha água

- Meta diária definida pela pessoa antes de começar, com valor inicial editável de **2.000 ml**.
- Registro rápido de **150, 250 ou 500 ml**, além de quantidade personalizada.
- Círculo que se preenche conforme o consumo, com total em ml e percentual da meta.
- Indicação de quanto falta para atingir a meta.
- Opção de desfazer o último registro do dia.
- Alteração da meta sem mudar as metas dos dias anteriores.
- Calendário mensal navegável, com detalhes ao selecionar uma data e contagem de metas alcançadas no mês exibido.

O calendário distingue **meta alcançada**, **meta não alcançada**, **hoje em andamento** e **dias anteriores ao início do acompanhamento, sem registro**. Datas futuras não permitem seleção. Ao virar o dia, o consumo atual começa em zero e o histórico é mantido.

Os valores são inteiros em mililitros: a meta aceita de 100 a 20.000 ml, e cada registro aceita de 1 a 10.000 ml. Os registros de consumo são adicionados ao dia atual; selecionar uma data passada permite consultar o histórico.

### Meu diário — Celebre seu processo

- Uma anotação por dia para escrever opiniões, sentimentos, conquistas e dificuldades.
- Seleção da data, navegação entre dias e botão para voltar a **Hoje**.
- Possibilidade de escrever sobre o dia atual ou dias anteriores, sem registrar datas futuras.
- Sentimento opcional: **Leve**, **Bem**, **Mais ou menos** ou **Difícil**.
- Texto de até **10.000 caracteres**, com quebras de linha.
- Botão **Guardar este dia** para finalizar a anotação e **Salvar alterações** para editar a mesma data.
- Rascunhos salvos automaticamente no navegador, separados por dia.
- Histórico com prévias das anotações e indicação dos rascunhos.
- Opção de descartar um rascunho, mediante confirmação, mantendo a versão já salva quando existir.
- Perguntas de inspiração para ajudar a começar a escrever.

Trocar de dia ou de página preserva os rascunhos. Ao começar a editar, a data da anotação fica fixa para que o texto não mude de dia à meia-noite. O salvamento automático guarda o **rascunho**; o botão de guardar ou salvar confirma a versão da anotação.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 | Componentes, estado e interação da interface |
| TypeScript 6 | Tipos, interfaces e verificação estática |
| Vite 8 | Servidor de desenvolvimento e build de produção |
| CSS puro | Layout responsivo, cores, animações e estilos dos componentes |
| SVG | Logo, ilustração e ícones |
| `localStorage` | Persistência local de hábitos, água, diário e rascunhos |
| ESLint | Análise estática do código |
| `node:test` e `node:assert` | Testes automatizados da lógica e da persistência |
| Git e GitHub | Versionamento e colaboração |

As dependências estão declaradas em [package.json](package.json), e as versões resolvidas estão em [package-lock.json](package-lock.json).

## Como executar

### Pré-requisitos

- **Node.js 24 ou superior**, para executar também os testes que importam arquivos TypeScript diretamente.
- **npm**, incluído na instalação do Node.js.
- **Git**, para clonar o repositório.
- Navegador atualizado com armazenamento local disponível.

Ambiente usado na validação local: **Node.js 26.13.0** e **npm 11.20.0**.

```bash
node --version
npm --version
git --version
```

### Instalação e desenvolvimento

```bash
git clone https://github.com/jchavesouto-eng/for-good.git
cd for-good
npm ci
npm run dev
```

`npm ci` instala as dependências conforme o arquivo de lock. Para adicionar ou atualizar uma dependência durante o desenvolvimento, use `npm install` e inclua a atualização do lock no commit.

Abra o endereço mostrado no terminal, normalmente `http://localhost:5173/`. Se a porta estiver ocupada, o servidor pode indicar outra. Para encerrar, pressione `Ctrl+C` no terminal.

Não é necessário configurar `.env`, chaves de API, banco de dados ou servidor de backend.

### Comandos disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática |
| `npm run build` | Verifica o TypeScript e gera os arquivos de produção em `dist/` |
| `npm run preview` | Serve localmente o build já gerado |
| `npm run lint` | Executa a análise estática com ESLint |
| `node --test test/*.test.mjs` | Executa todos os testes automatizados |

O comando de testes é executado diretamente pelo Node.js; não há script `npm test` no projeto.

### Build e publicação

```bash
npm run build
npm run preview
```

Abra o endereço informado pelo preview, normalmente `http://localhost:4173/`.

Para publicar, use uma hospedagem de arquivos estáticos, configurando `npm run build` como comando de build e `dist` como diretório de saída. O preview serve para conferir o build localmente. Se a hospedagem usar uma subpasta, ajuste a opção `base` em [vite.config.ts](vite.config.ts) para esse caminho antes de gerar o build.

## Testes e verificação

Antes de abrir um Pull Request, execute:

```bash
npm run lint
npm run build
node --test test/*.test.mjs
```

A suíte atual contém **15 testes**, distribuídos assim:

| Arquivo | Cobertura |
| --- | --- |
| [test/datas.test.mjs](test/datas.test.mjs) | Reinício diário e semanal, sequências, mudança de ano e fevereiro bissexto |
| [test/water.test.mjs](test/water.test.mjs) | Meta, consumo, desfazer, histórico por dia, validação de valores e persistência |
| [test/diary.test.mjs](test/diary.test.mjs) | Anotação por data, edição, rascunhos, descarte, limites de texto e persistência |

Os testes de água e diário também verificam dados corrompidos e falhas de acesso ou gravação no armazenamento. São testes da lógica e da persistência; a navegação, o uso por teclado e a apresentação em diferentes tamanhos de tela devem ser conferidos no navegador.

## Dados e armazenamento

O app funciona no navegador, sem cadastro de conta ou sincronização com um servidor. Os dados são guardados em JSON no `localStorage`:

| Chave | Conteúdo | Módulo responsável |
| --- | --- | --- |
| `for-good-habitos` | Hábitos e datas de conclusão | [src/storage.ts](src/storage.ts) |
| `for-good-agua` | Meta, histórico de mudanças da meta e registros de consumo por dia | [src/water.ts](src/water.ts) |
| `for-good-diario` | Anotações finalizadas e rascunhos por data | [src/diary.ts](src/diary.ts) |

As datas usam o formato `AAAA-MM-DD` e o horário local do dispositivo. A aplicação atualiza o dia à meia-noite e quando recupera o foco ou muda de visibilidade.

Cada hábito guarda as datas em que foi concluído. A hidratação mantém o consumo e a meta correspondente a cada dia. No diário, salvar novamente uma data atualiza sua anotação, sem criar uma segunda entrada para o mesmo dia.

### Limitações do armazenamento local

- Os dados permanecem ao recarregar a página quando a gravação foi bem-sucedida.
- Eles ficam associados ao navegador e à origem do site: protocolo, domínio e porta. Desenvolvimento, preview e site publicado têm armazenamentos separados.
- Não há sincronização entre dispositivos, contas ou navegadores, nem exportação ou backup automático.
- Limpar os dados do site remove os registros; sessões de navegação privada podem descartá-los ao encerrar.
- Se a leitura encontrar dados inválidos, o app preserva o conteúdo original. Se uma gravação falhar, exibe uma mensagem para informar que as alterações podem não persistir.

## Estrutura do projeto

```text
for-good/
├── public/
│   └── favicon.svg          # Ícone da marca
├── src/
│   ├── components/
│   │   ├── AguaPage.tsx      # Meta, consumo e calendário de água
│   │   ├── AguaPage.css
│   │   ├── DiarioPage.tsx    # Editor diário, rascunhos e histórico
│   │   ├── DiarioPage.css
│   │   ├── Cabecalho.tsx     # Resumo e progresso dos hábitos
│   │   ├── Filtros.tsx       # Filtros de hábitos
│   │   ├── HabitoForm.tsx    # Cadastro de hábito
│   │   ├── HabitoItem.tsx    # Conclusão e histórico de um hábito
│   │   ├── Icon.tsx          # Ícones e logo em SVG
│   │   ├── WelcomeArt.tsx    # Ilustração da página inicial
│   │   └── WelcomeArt.css
│   ├── App.tsx              # Navegação, boas-vindas e estado dos hábitos
│   ├── App.css              # Estilos gerais e da página de hábitos
│   ├── index.css            # Cores, estilos globais e acessibilidade
│   ├── storage.ts           # Leitura, validação e gravação dos hábitos
│   ├── water.ts             # Lógica e persistência da hidratação
│   ├── diary.ts             # Lógica e persistência do diário
│   ├── types.ts             # Tipos dos hábitos e filtros
│   ├── utils.ts             # Datas, períodos e sequências
│   └── main.tsx             # Entrada da aplicação React
├── test/
│   ├── datas.test.mjs
│   ├── water.test.mjs
│   └── diary.test.mjs
├── index.html               # Documento HTML, idioma e metadados
├── package.json             # Dependências e scripts
├── package-lock.json        # Versões resolvidas das dependências
├── eslint.config.js         # Configuração do ESLint
├── tsconfig.json            # Referências das configurações TypeScript
└── vite.config.ts           # Configuração do Vite
```

## Como contribuir

Nenhuma alteração vai direto para a `main`. O fluxo da equipe é:

1. Atualize sua cópia local da `main`.
2. Crie uma branch para a tarefa.
3. Faça as alterações e execute as verificações descritas acima.
4. Revise os arquivos alterados e crie um commit com mensagem clara.
5. Envie a branch e abra um **Pull Request** para a `main`.
6. Outra pessoa da equipe revisa o código; após a aprovação, é feito o merge.

```bash
git checkout main
git pull
git checkout -b feature/nome-da-tarefa

# Após implementar e validar as alterações:
git status
git add caminho/do/arquivo-alterado
git commit -m "Descreve o que mudou"
git push -u origin feature/nome-da-tarefa
```

## Equipe

| Nome | Papel |
| --- | --- |
| Juliana Chaves | Líder / Dev Front-end |
| Laura Ladeira | Integração / Git |
| Renato Bezerra | Documentação / QA |

**Orientador:** Prof. Maurício Moreira Neto, Universidade Christus.

## Próximos passos

As funcionalidades abaixo ainda não estão implementadas:

- [ ] Editar o nome, a descrição e a frequência de um hábito já criado.
- [ ] Escolher cores ou ícones para cada hábito.
- [ ] Adicionar gráfico mensal de constância dos hábitos.
- [ ] Exportar e importar dados para backup.
- [ ] Publicar o app e adicionar o link de acesso a este README.

## Aprendizados

O projeto reúne os conteúdos do GEP: controle de versão com Git e GitHub, tipos e interfaces em TypeScript, componentes e props em React, estado com `useState`, efeitos com `useEffect`, referências com `useRef`, listas com `key` e trabalho colaborativo com branches e Pull Requests.

As funcionalidades de hidratação e diário também exercitam validação de dados, persistência local, tratamento de datas, testes automatizados e organização da lógica fora dos componentes de interface.

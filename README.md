# For Good

Um app web para criar hábitos, marcar o que você fez hoje e acompanhar sua constância ao longo dos dias.

Projeto desenvolvido no **Grupo de Estudos e Pesquisa (GEP) "Criando meu Primeiro Projeto Web"**, da Universidade Christus, com React, TypeScript e Vite.

---

## Funcionalidades

- **Cadastro de hábitos** com nome, descrição opcional e frequência (diário ou semanal).
- **Marcar como feito** com um clique, e desmarcar se foi sem querer.
- **Anel de progresso** no topo, mostrando quantos hábitos do dia já foram concluídos.
- **O dia reinicia sozinho.** Cada hábito guarda as datas em que foi concluído, então não existe botão de "novo dia".
- **Sequência de dias seguidos** nos hábitos diários.
- **Histórico dos últimos 7 dias** em cada hábito, em forma de bolinhas.
- **Hábitos semanais** contam como feitos na semana inteira (a semana começa no domingo).
- **Filtros** para ver todos, só os pendentes ou só os concluídos.
- **Dados salvos no navegador** (`localStorage`): ao recarregar a página, nada se perde.
- **Layout responsivo** e **modo escuro automático**, de acordo com o tema do sistema.

## Tecnologias

| Tecnologia | Para que usamos 
| [React](https://react.dev/) | Interface feita de componentes reutilizáveis |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática para escrever código mais seguro |
| [Vite](https://vite.dev/) | Servidor de desenvolvimento e build |
| CSS puro | Estilo, com variáveis CSS e tema claro/escuro |
| Git e GitHub | Versionamento e trabalho em equipe |

## Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- [Git](https://git-scm.com/)

Para conferir se estão instalados:

```bash
node --version
npm --version
git --version
```

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/jchavesouto-eng/habit-tracker.git

# 2. Entre na pasta do projeto
cd habit-tracker

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173/`).

### Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com recarga automática |
| `npm run build` | Verifica os tipos e gera a versão otimizada para publicação |
| `npm run preview` | Visualiza localmente a versão gerada pelo build |
| `npm run lint` | Procura erros e problemas de estilo no código |

## Estrutura do projeto

```
src/
├── components/
│   ├── Cabecalho.tsx     # Data, mensagem e anel de progresso
│   ├── Filtros.tsx       # Botões Todos / Pendentes / Concluídos
│   ├── HabitoForm.tsx    # Formulário de novo hábito
│   └── HabitoItem.tsx    # Um hábito da lista
├── App.tsx               # Estado da aplicação e lógica principal
├── App.css               # Estilos da aplicação
├── index.css             # Variáveis de cor e estilos globais
├── types.ts              # Interfaces e tipos (Habito, NovoHabito, Filtro...)
├── utils.ts              # Funções de data, sequência e período
└── main.tsx              # Ponto de entrada do React
```

## Como os dados são organizados

Cada hábito é descrito por uma interface TypeScript:

```ts
interface Habito {
  id: number;
  nome: string;
  descricao?: string;                // opcional
  frequencia: "diario" | "semanal";  // união de valores fixos
  concluidoEm: string[];             // datas no formato "AAAA-MM-DD"
}
```

Em vez de guardar apenas "feito ou não feito", o app guarda **as datas** em que o hábito foi concluído. É isso que permite reiniciar o dia automaticamente, calcular a sequência e desenhar o histórico dos últimos 7 dias.

## Como contribuir (fluxo da equipe)

Nenhuma alteração vai direto para a `main`. O fluxo é:

1. Atualize seu repositório local:
   ```bash
   git checkout main
   git pull
   ```
2. Crie uma branch para a sua tarefa:
   ```bash
   git checkout -b feature/nome-da-tarefa
   ```
3. Faça as alterações e commits com mensagens claras (por exemplo, `Adiciona filtro de hábitos pendentes`):
   ```bash
   git add .
   git commit -m "Descreve o que mudou"
   ```
4. Envie a branch:
   ```bash
   git push -u origin feature/nome-da-tarefa
   ```
5. No GitHub, abra um **Pull Request** para a `main`.
6. Outra pessoa da equipe revisa o código. Depois da aprovação, faz o **merge**.

## Equipe

| Nome | Papel | 
| Juliana Chaves | Líder / Dev Front-end | 
| Laura Ladeira | Integração / Git |
| Renato Bezerra | Documentação / QA |

> Orientador: Prof. Maurício Moreira Neto, Universidade Christus.

## Próximos passos

- [ ] Editar um hábito já criado
- [ ] Escolher cores ou ícones para cada hábito
- [ ] Gráfico de constância ao longo do mês
- [ ] Publicação (deploy) do app

## Aprendizados

Este projeto reúne os conteúdos do GEP: controle de versão com Git e GitHub, tipagem com TypeScript (interfaces, tipos opcionais e uniões), componentes e props em React, estado com `useState`, efeitos com `useEffect`, listas com `key` e trabalho colaborativo com branches e Pull Requests.
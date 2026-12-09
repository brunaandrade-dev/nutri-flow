# 🌿 NutriFlow

Aplicativo web mobile-first para registro alimentar e hidratação. Projeto educacional de portfólio front-end.

## Funcionalidades
- Dashboard diário, calorias e macronutrientes
- CRUD de refeições (criar, ler, editar e excluir)
- Registro de água em incrementos de 250 ml
- Histórico por data e gráfico dos últimos sete dias
- Metas editáveis e persistência local
- Layout responsivo e dados de demonstração opcionais

## Stack
React 19, TypeScript, Vite 6, Lucide React, CSS Grid/Flexbox e Web Storage API.

## Executar localmente
Instale Node.js 22 LTS (22.12 ou superior) e npm. Abra a pasta no VS Code e execute:

```bash
npm install
npm run dev
```
Abra a URL exibida no terminal (normalmente http://localhost:5173).

```bash
npm run build
npm run preview
```

## Testar no celular
No Chrome ou Edge, abra DevTools (F12), use Ctrl+Shift+M (Cmd+Shift+M no macOS com DevTools aberto) e escolha um dispositivo. Para testar em um celular real na mesma rede Wi-Fi, abra a URL Network indicada pelo Vite. Permita o acesso à rede local no firewall se necessário. O app não depende de APIs externas.

## Estrutura
- `src/App.tsx`: interface e fluxos de registro
- `src/store.ts`: tipos, agregação e persistência
- `src/style.css`: layout mobile-first
- `src/main.tsx`: inicialização React

## Publicação
Crie um repositório vazio chamado `nutri-flow` no GitHub. Na pasta do projeto:

```bash
git init
git add .
git commit -m "feat: initial NutriFlow application"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/nutri-flow.git
git push -u origin main
```
Na Vercel, importe o repositório, escolha Vite, comando `npm run build` e diretório `dist`. Não são necessárias variáveis de ambiente.

## Limitações e próximos passos
Dados e metas iniciais são ilustrativos, não constituem orientação nutricional. O usuário informa os nutrientes manualmente. Dados ficam no navegador, sem autenticação ou sincronização. Próximos passos: testes automatizados, Supabase, autenticação e catálogo de alimentos. A aplicação não é um app nativo nem PWA.

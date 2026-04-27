# Nexus Mail — Guia de início

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` e faça login com **Admin / Admin**.

---

## 📁 Estrutura

```
src/
├── constants/       theme.js · i18n.js · fallback.js
├── services/        MailService.js          ← único ponto de acesso à API
├── api/             claude.js               ← chamada à API do Claude
├── contexts/        Auth · Lang · Toast
├── hooks/           index.js
├── utils/           helpers.js
├── components/
│   ├── atoms/       Avatar · AvatarStack · Spinner · SubMenuIcon · EmptyState
│   ├── GlobalStyles.jsx
│   ├── MailCard.jsx         (C4 — item da lista)
│   ├── Toolbar.jsx          (C3 — barra de ações)
│   └── SmartReplyPanel.jsx  (Feature extra — AI)
├── panels/
│   ├── Sidebar.jsx          (C2 — árvore de menus)
│   └── MailList.jsx         (C4 — lista de cards)
├── screens/
│   ├── LoginScreen.jsx
│   └── MainScreen.jsx       ← orquestra os 4 componentes
├── App.jsx
└── main.jsx
```

---

## 🔌 Trocando a API

Edite **apenas** `src/services/MailService.js`:

```js
const MailService = {
  async getMenus() {
    const res = await fetch("https://sua-api.com/menus");
    return res.json();
  },
  async getItems(subMenuId) {
    const res = await fetch(`https://sua-api.com/items/${subMenuId}`);
    return res.json();
  },
};
```

---

## Feature Extra — Smart Reply

Ao clicar em qualquer card, um painel lateral desliza com:
- **Participantes** da conversa
- **Resumo gerado por IA** com efeito typewriter
- **3 sugestões de resposta** (Formal / Casual / Breve) geradas pelo Claude
- **Área de rascunho** com botões Usar / Copiar / Enviar

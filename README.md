# GA Estratégias - Site Institucional

Site one-page premium para consultoria comercial com tema roxo/preto e background plasma animado.

## 🎨 Customização do Plasma

### Ajustes de Intensidade

No arquivo `src/index.css`, você pode ajustar as variáveis:

```css
:root {
  --plasma-opacity: 0.6;    /* 0.3 = sutil, 0.8 = intenso */
  --plasma-blur: 120px;      /* 60 = nítido, 160 = difuso */
  --glow-strength: 0.35;     /* 0.2 = sutil, 0.5 = forte */
  --wave-opacity: 0.5;       /* 0.3 = sutil, 0.7 = visível */
}
```

### Desativar Animações

O site respeita `prefers-reduced-motion` automaticamente. Para forçar desativação:

```css
/* Adicionar no final de index.css */
.animate-plasma-drift,
.animate-plasma-drift-slow,
.animate-wave-flow,
.animate-aurora-shift {
  animation: none !important;
}
```

### Cores do Plasma

No `PlasmaBackground.tsx`, ajuste os valores HSL nos gradients:

- `hsla(263, 70%, XX%)` - Roxo principal
- `hsla(292, 60%, XX%)` - Magenta accent
- Aumente o 3º valor (luminosidade) para cores mais claras

## 🔗 Links Configuráveis

No arquivo `src/lib/config.ts`:

```typescript
links: {
  whatsapp: "https://wa.me/5511999999999",
  linkedin: "https://linkedin.com/in/grazielle",
  email: "mailto:contato@gaestrategias.com",
}
```

## 📱 Responsividade

- **Desktop**: Rail lateral + topbar completa
- **Mobile**: Menu hambúrguer + layout adaptado

## 🚀 Performance

- Animações desabilitadas em `prefers-reduced-motion`
- Lazy loading de imagens
- Intersection Observer para animações de entrada
- CSS-only para efeitos plasma (sem ThreeJS)

## 📦 Tecnologias

- React + TypeScript
- Tailwind CSS
- Vite
- Lucide Icons

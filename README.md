# fuelmatch-app 📱

App mobile do FuelMatch — interface do atleta para acompanhar plano alimentar com periodização dinâmica, registrar treinos e fazer check-in semanal.

[![Expo SDK](https://img.shields.io/badge/Expo-51-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.74-61dafb?logo=react)](https://reactnative.dev)

---

## Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| React Native | 0.74 | Framework mobile |
| Expo | 51 | Toolchain + OTA updates |
| Expo Router | 3 | Navegação file-based |
| TypeScript | 5 | Linguagem |
| Zustand | 4 | Gerenciamento de estado |
| TanStack Query | 5 | Cache + sync com API |
| MMKV | 2 | Storage persistente (tokens) |
| Reanimated | 3 | Animações nativas |
| Expo Notifications | — | Push notifications |

---

## Pré-requisitos

- Node.js 20+
- Expo CLI: `npm install -g expo-cli`
- Para iOS: macOS + Xcode 15+
- Para Android: Android Studio + emulador configurado
- App **Expo Go** no celular (para desenvolvimento rápido)

---

## Setup local

### 1. Clonar o repositório

```bash
git clone https://github.com/fuelmatch-app/fuelmatch-app.git
cd fuelmatch-app
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

```bash
cp .env.example .env.local
```

```env
# .env.local
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_API_URL_PROD=https://api.fuelmatch.app
EXPO_PUBLIC_SENTRY_DSN=
```

> **Atenção**: variáveis com prefixo `EXPO_PUBLIC_` ficam expostas no bundle. Nunca colocar secrets aqui.

### 4. Iniciar o servidor de desenvolvimento

```bash
# Abre o Expo DevTools — escanear QR com Expo Go
npx expo start

# Abrir direto no emulador Android
npx expo start --android

# Abrir direto no simulador iOS
npx expo start --ios
```

---

## Estrutura do projeto

```
fuelmatch-app/
├── app/                          # Rotas (Expo Router file-based)
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── login.tsx             # Tela de login
│   │   ├── register.tsx          # Cadastro
│   │   └── onboarding/
│   │       ├── profile.tsx       # Dados pessoais
│   │       ├── anamnesis.tsx     # Anamnese inicial
│   │       └── goals.tsx         # Objetivo (hipertrofia/cutting/etc)
│   │
│   ├── (tabs)/
│   │   ├── _layout.tsx           # Tab bar
│   │   ├── today.tsx             # ← Tela principal: plano do dia
│   │   ├── progress.tsx          # Evolução e histórico
│   │   ├── checkin.tsx           # Check-in semanal
│   │   └── profile.tsx           # Perfil do atleta
│   │
│   └── _layout.tsx               # Root layout + providers
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx            # Variantes: primary, secondary, ghost
│   │   ├── Input.tsx             # Text, number, password
│   │   ├── Card.tsx              # Surface card
│   │   ├── MacroBar.tsx          # Barra de progresso de macros
│   │   ├── MacroRing.tsx         # Anel circular (% consumido)
│   │   ├── Badge.tsx             # Tags de status
│   │   ├── Avatar.tsx            # Foto com fallback
│   │   ├── Skeleton.tsx          # Loading state
│   │   └── BottomSheet.tsx       # Modal bottom sheet
│   │
│   ├── layout/
│   │   ├── Screen.tsx            # Wrapper com safe area
│   │   └── Header.tsx
│   │
│   └── features/
│       ├── today/
│       │   ├── MacroSummary.tsx  # Cards de macros do dia
│       │   ├── MealCard.tsx      # Card de refeição expandível
│       │   ├── FoodSearch.tsx    # Busca de alimentos (TACO)
│       │   └── TrainingLogger.tsx # Registrar tipo de treino
│       │
│       └── checkin/
│           ├── RatingSelector.tsx # Seletor 1-5 com emoji
│           ├── AdherenceSlider.tsx
│           └── CheckinSuccess.tsx
│
├── stores/                       # Zustand
│   ├── auth.store.ts             # Token, usuário logado
│   ├── plan.store.ts             # Plano do dia, macros consumidas
│   └── checkin.store.ts          # Draft do check-in (persiste entre steps)
│
├── services/
│   ├── api.ts                    # Axios instance + interceptors
│   ├── auth.service.ts
│   ├── plan.service.ts
│   ├── checkin.service.ts
│   └── periodization.service.ts
│
├── hooks/
│   ├── useTodayMacros.ts         # React Query: macros do dia
│   ├── useCheckIn.ts             # React Query: check-in
│   └── useFoodSearch.ts          # Debounced food search
│
├── constants/
│   ├── colors.ts                 # Paleta FuelMatch
│   ├── typography.ts
│   └── spacing.ts
│
├── utils/
│   ├── macros.ts                 # Helpers de cálculo de macros
│   └── format.ts                 # Formatação de números, datas
│
└── assets/
    ├── images/
    └── fonts/
```

---

## Telas principais

### Today — Plano do dia
```
┌─────────────────────────────┐
│  Terça · Treino pesado  🔥  │
│                             │
│  2.840 kcal                 │
│  P 209g  C 364g  G 71g     │
│  [████████░░░░░░░░] 52%     │
│                             │
│  [+ Registrar treino]       │
│                             │
│  ─ Café da manhã  580kcal  │
│  ─ Pré-treino    420kcal   │
│  ─ Almoço        780kcal   │
│  ─ Pós-treino    310kcal   │
│  ─ Jantar        520kcal   │
│  ─ Ceia          230kcal   │
└─────────────────────────────┘
```

### Check-in semanal (4 steps, < 90s)
```
Step 1 → Peso desta semana (opcional)
Step 2 → Energia [😞😕😐🙂😄] + Sono [😞😕😐🙂😄]
Step 3 → Performance [😞😕😐🙂😄] + Aderência [slider 0-100%]
Step 4 → Observações (opcional) + Enviar
```

---

## Design System

### Paleta de cores
```typescript
export const colors = {
  brand: {
    50:  '#E1F5EE',
    100: '#9FE1CB',
    500: '#1D9E75',  // brand principal
    700: '#085041',
    900: '#04342C',
  },
  accent: {
    400: '#EF9F27',
  },
  neutral: {
    50:  '#F9F9F7',
    500: '#888780',
    900: '#1C1C1A',
  },
};
```

---

## Scripts

```bash
npx expo start            # Desenvolvimento
npx expo start --android  # Emulador Android
npx expo start --ios      # Simulador iOS
npx expo build            # Build de produção (EAS)
npm run lint              # ESLint
npm run type-check        # tsc --noEmit
npm run test              # Jest
```

---

## Build de produção (EAS Build)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login na conta Expo
eas login

# Build para Android (APK interno)
eas build --platform android --profile preview

# Build para iOS (TestFlight)
eas build --platform ios --profile preview
```

---

## Convenções

- Componentes em PascalCase, arquivos em camelCase
- Exports nomeados (sem default exports em componentes)
- Hooks sempre com prefixo `use`
- Zustand stores: um por domínio de negócio
- React Query para todo dado que vem da API

---

## Contribuindo

1. Branch a partir de `develop`: `git checkout -b feature/42-nome`
2. `npm run lint && npm run type-check` devem passar
3. Testar em iOS e Android antes do PR
4. PR para `develop` com template preenchido

---

## Licença

Proprietário — FuelMatch © 2025. Todos os direitos reservados.

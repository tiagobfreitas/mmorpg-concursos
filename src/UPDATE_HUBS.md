# 🔄 ATUALIZAÇÃO EM MASSA DOS HUBS

## Hubs que precisam atualização:

1. ✅ HubEstudos.tsx - **CORRIGIDO**
2. ⏳ HubConcursos.tsx
3. ⏳ HubAvatar.tsx
4. ⏳ HubMentores.tsx
5. ⏳ HubMissoes.tsx
6. ⏳ AlbertEinsteinHub.tsx
7. ⏳ PapaiNoelHub.tsx

## Padrão de Atualização:

### 1. Adicionar import:
```tsx
import { useModo } from '../../context/ModoContext';
```

### 2. Adicionar hook na função:
```tsx
export default function MeuHub({ navigate }: Props) {
  const { voltarParaHome, isEstudo, isGame } = useModo();
  // ... resto do código
}
```

### 3. Substituir botão voltar:
```tsx
// ANTES:
<Button onClick={() => navigate('vila-ninja')}>
  Voltar
</Button>

// DEPOIS:
<Button onClick={voltarParaHome}>
  <ArrowLeft className="w-4 h-4 mr-2" />
  Voltar
</Button>
```

## Arquivos Já Atualizados:
- ✅ `/screens/aluno/HubEstudos.tsx`
- ✅ `/screens/aluno/VilaNinja.tsx`
- ✅ `/App.tsx`
- ✅ `/AppContent.tsx`


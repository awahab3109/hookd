# Next.js Project with Full Stack Setup

This project includes:
- **Next.js 15** with App Router
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** - UI component library
- **Redux Toolkit** - State management
- **React Query (@tanstack/react-query)** - Server state management
- **Zod** - Schema validation
- **React Hook Form** - Form handling

## Getting Started

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
nextjs-app/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Home page with examples
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── counter-example.tsx # Redux example
│   ├── todos-example.tsx   # React Query example
│   └── example-form.tsx    # React Hook Form + Zod example
├── lib/
│   ├── features/
│   │   └── counter/
│   │       └── counterSlice.ts  # Redux slice
│   ├── queries/
│   │   └── useTodos.ts          # React Query hooks
│   ├── schemas/
│   │   └── userSchema.ts        # Zod schemas
│   ├── store.ts                 # Redux store
│   ├── hooks.ts                 # Typed Redux hooks
│   ├── providers.tsx            # Client providers wrapper
│   └── utils.ts                 # Utility functions
```

## Usage Examples

### Redux Toolkit
```typescript
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { increment } from '@/lib/features/counter/counterSlice';

const count = useAppSelector((state) => state.counter.value);
const dispatch = useAppDispatch();
dispatch(increment());
```

### React Query
```typescript
import { useTodos } from '@/lib/queries/useTodos';

const { data, isLoading, error } = useTodos();
```

### React Hook Form + Zod
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema } from '@/lib/schemas/userSchema';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(userSchema),
});
```

### Adding shadcn/ui Components
```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
```

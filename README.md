# Bade Academy - Madarasatu Cibaadu Raxmaan

Nidaam buuxa (Full-Stack) oo loogu talagalay maamulka **Madarasatu Cibaadu Raxmaan**, kuna shaqaynaya magaca **Bade Academy**.

## Sida Aad U Kicinayso Mashruuca (Tallaabo Tallaabo)

### 1. Samaynta Database-ka (Supabase)
1. Gal akoonkaaga [Supabase](https://supabase.com).
2. Samee mashruuc cusub (New Project).
3. Tag qaybta **SQL Editor**, ku dhex koobiyee waxa ku jira faylka `supabase_schema.sql`, ka dibna guji **Run**.

### 2. Ku Xidhidda Furayaasha (Environment Variables)
1. Mashruuca Supabase dhexdiisa tag **Project Settings -> API**.
2. Koobiyee **Project URL** iyo **anon public key**.
3. Faylka `.env.local.example` u beddel magaciisa `.env.local` oo geli labadaas fure.

### 3. Rakibidda & Kicinta Software-ka
Fur Terminal-ka (VS Code) gudaha galkan, oo ku orod labadan amar:

```bash
npm install
npm run dev
```

Ka dib fur browser-kaaga oo booqo: `http://localhost:3000`

## Meelaha Aad Ka Beddeli Karto Waxyaabaha Kale
- **`config/schoolConfig.ts`**: Halkan ka beddel magaca software-ka, magaca madarasadda, magaalada, ama lacagta bisha.
- **`app/api/`**: Waxaa ku jira dhammaan Backend API routes-ka (`students`, `classes`, `teachers`, `attendance`).

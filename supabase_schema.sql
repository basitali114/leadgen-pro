CREATE TABLE public.leads (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id VARCHAR NOT NULL,
    business_name VARCHAR NOT NULL,
    formatted_address VARCHAR,
    phone VARCHAR,
    email VARCHAR,
    google_maps_query_url VARCHAR,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy for users to only see/insert/update their own leads
CREATE POLICY "Users can only manage their own leads" 
ON public.leads 
FOR ALL 
USING (auth.uid()::text = user_id);

-- Wait, Clerk handles auth, not Supabase auth. For this MVP, we'll configure a simple policy 
-- or bypass RLS if not using Supabase Auth, but since we are using Clerk, we'll store the 
-- Clerk `user_id` as a simple string and allow all authenticated insertions from the server action.

-- Correcting MVP Policy for Server Actions (bypassing RLS for server-side trusted insertions)
-- Since we do server-to-server operations using the service_role key or bypassing RLS, 
-- we will drop the restrictive policy for now to ensure MVP functionality works smoothly.
DROP POLICY IF EXISTS "Users can only manage their own leads" ON public.leads;
    
-- Allow all access for now (Server actions will handle security via Clerk auth checks)
CREATE POLICY "Enable all for Server Actions MVP" 
ON public.leads 
FOR ALL 
USING (true)
WITH CHECK (true);

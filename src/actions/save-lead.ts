'use server';

import { createClient } from '@supabase/supabase-js';
import { auth } from '@clerk/nextjs/server';

interface SaveLeadParams {
    name: string;
    formatted_address: string;
    phone: string | null;
    email: string | null;
}

export async function saveLeadAction(leadData: SaveLeadParams) {
    // 1. Authenticate user via Clerk
    const { userId } = await auth();

    if (!userId) {
        return { error: 'You must be logged in to save leads.' };
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error("Missing Supabase environment variables.");
        return { error: 'Database configuration error.' };
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 2. Generate a Google Maps search URL for easy access by the user later
    const searchQuery = encodeURIComponent(`${leadData.name} ${leadData.formatted_address}`);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;

    // 3. Insert into Supabase
    try {
        const { data, error } = await supabase
            .from('leads')
            .insert([
                {
                    user_id: userId,
                    business_name: leadData.name,
                    formatted_address: leadData.formatted_address,
                    phone: leadData.phone,
                    email: leadData.email,
                    google_maps_query_url: mapsUrl
                }
            ])
            .select()
            .single();

        if (error) {
            console.error("Supabase Insert Error:", error);
            return { error: 'Failed to save lead to the database.' };
        }

        return { success: true, data };
    } catch (err) {
        console.error("Unexpected Save Error:", err);
        return { error: 'An unexpected error occurred while saving the lead.' };
    }
}

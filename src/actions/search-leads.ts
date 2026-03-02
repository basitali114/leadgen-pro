'use server';

export async function searchLeadsAction(industry: string, region: string) {
    if (!industry || !region) {
        return { error: 'Both industry and region are required.' };
    }

    try {
        console.log(`[Overpass] Geocoding region: ${region}`);

        // Step 1: Geocode the region using Nominatim API (Free & No Key)
        const geocodeRes = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(region)}&format=json&limit=1`,
            { headers: { 'User-Agent': 'LeadGenPro-App' } }
        );

        const geocodeData = await geocodeRes.json();
        if (!geocodeData || geocodeData.length === 0) {
            return { error: 'Could not find the specified region.' };
        }

        const bbox = geocodeData[0].boundingbox;
        // Nominatim returns: [south, north, west, east]
        // Overpass requires: south, west, north, east
        const south = bbox[0];
        const north = bbox[1];
        const west = bbox[2];
        const east = bbox[3];

        console.log(`[Overpass] Bounds for ${region}: [${south}, ${west}, ${north}, ${east}]`);

        // Step 2: Query Overpass API for businesses matching the industry
        // We look for nodes/ways/relations with the keyword in ANY tag (not just the name)
        // to dramatically increase search success rates for terms like "plumber" or "lawyer".
        // We explicitly filter for places WITHOUT a "website" tag.

        const overpassQuery = `
            [out:json][timeout:25];
            (
              node[~"."~"${industry}",i][!"website"](${south},${west},${north},${east});
              way[~"."~"${industry}",i][!"website"](${south},${west},${north},${east});
              relation[~"."~"${industry}",i][!"website"](${south},${west},${north},${east});
            );
            out center;
        `;

        const overpassRes = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            body: overpassQuery,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });

        if (!overpassRes.ok) {
            return { error: 'Failed to query the Overpass API.' };
        }

        const data = await overpassRes.json();

        // Step 3: Format the leads aggressively looking for all contact info
        const leads = data.elements.map((el: any) => {
            const tags = el.tags || {};

            // Build the most complete address possible
            const housenumber = tags['addr:housenumber'] || '';
            const street = tags['addr:street'] || '';
            const city = tags['addr:city'] || '';
            const postcode = tags['addr:postcode'] || '';
            const fullAddress = [housenumber, street, city, postcode].filter(Boolean).join(' ').trim();

            return {
                id: el.id,
                name: tags.name || 'Unknown Business',
                formatted_address: fullAddress || region,
                phone: tags.phone || tags['contact:phone'] || tags.mobile || tags['contact:mobile'] || null,
                email: tags.email || tags['contact:email'] || null,
                has_website: false,
                lat: el.lat || (el.center && el.center.lat) || 0,
                lon: el.lon || (el.center && el.center.lon) || 0
            };
        }).filter((lead: any) => lead.name !== 'Unknown Business');

        return { leads: leads.slice(0, 50) }; // Limit to top 50 to avoid massive payloads

    } catch (error: any) {
        console.error('Action error:', error);
        return { error: error.message || 'An unexpected error occurred.' };
    }
}

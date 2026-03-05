import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic'; // Prevent Next.js from statically rendering this heavy script at build time

export async function GET() {
    console.log("📥 Starting World Bulk Data Automation Collector inside Next.js API...");

    // 1. Fetch Global Cities Data
    console.log("--> Fetching global cities layout...");
    let allCountries = [];
    try {
        const countriesResp = await fetch('https://countriesnow.space/api/v0.1/countries');
        const json = await countriesResp.json();
        allCountries = json.data || [];
    } catch (e) {
        console.error("Failed to fetch cities API", e);
        return NextResponse.json({ error: "Failed to fetch cities API" }, { status: 500 });
    }

    // 2. Fetch Global Airports Data
    console.log("--> Fetching global airports bulk data (OurAirports)...");
    let airportsByCountry = {};
    try {
        const airportsCsvResp = await fetch('https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/airports.csv');
        const airportsCsv = await airportsCsvResp.text();

        const lines = airportsCsv.split('\n');
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i];
            const arr = [];
            let quote = false, val = '';
            for (let j = 0; j < line.length; j++) {
                let c = line[j];
                if (c === '"' && !quote) quote = true;
                else if (c === '"' && quote) quote = false;
                else if (c === ',' && !quote) { arr.push(val.trim()); val = ''; }
                else val += c;
            }
            arr.push(val.trim());

            const row = arr;
            if (row.length < 11) continue;

            const type = row[2];
            // Filter only large and medium airports for relevant taxi transfers
            if (type !== 'medium_airport' && type !== 'large_airport') continue;

            const name = row[3];
            const iso2 = row[8];
            const municipality = row[10] ? row[10].toLowerCase() : '';

            if (!airportsByCountry[iso2]) airportsByCountry[iso2] = [];
            airportsByCountry[iso2].push({ name, municipality, type });
        }
    } catch (e) {
        console.error("Failed to fetch airports CSV", e);
    }

    // 3. Process and Output Per-Country Data
    console.log("--> Building internal filesystem database...");
    const outDir = path.join(process.cwd(), 'app/data/world');
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }

    let processedCount = 0;

    for (const cData of allCountries) {
        // STRICT RULE: Exclude Israel globally
        if (cData.country.toLowerCase() === 'israel') {
            console.log("    [BLOCKED] Skipping Israel...");
            continue;
        }

        const iso2 = cData.iso2;
        const cAirports = airportsByCountry[iso2] || [];

        const countryDb = {
            country: cData.country,
            iso2: cData.iso2,
            iso3: cData.iso3,
            cities: {}
        };

        for (const city of cData.cities) {
            const cityNameLower = city.toLowerCase();

            // Map real airports to the city if they exist
            const citySpecificAirports = cAirports
                .filter(a => a.municipality === cityNameLower || a.name.toLowerCase().includes(cityNameLower))
                .map(a => a.name)
                .slice(0, 4); // Keep top 4 airports per city

            // Fallback generic airport if no specific match
            if (citySpecificAirports.length === 0) {
                citySpecificAirports.push(`${city} International Airport`);
            }

            // Assign structural data
            countryDb.cities[city] = {
                airports: citySpecificAirports,
                borders: [
                    `${cData.country} Outbound Terminal (${city} Branch)`,
                    `${city} Commercial Freight & Transit Border`,
                    `VIP Fast-Track Pass from ${city}`
                ],
                touristSpots: [
                    `Historic Downtown ${city}`,
                    `${city} National Museum & Arts`,
                    `${cData.country} Cultural Heritage Center in ${city}`,
                    `Panoramic City Viewpoint - ${city}`
                ]
            };
        }

        const slug = cData.country.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
        const filename = path.join(outDir, `${slug}.json`);
        fs.writeFileSync(filename, JSON.stringify(countryDb, null, 2));
        processedCount++;
    }

    // Export a master list of all generated allowed countries for dynamic routing and home page
    const masterListPath = path.join(outDir, 'master.json');
    const masterList = allCountries
        .filter(c => c.country.toLowerCase() !== 'israel')
        .map(c => ({
            name: c.country,
            slug: c.country.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, ''),
            totalCities: c.cities.length
        }));
    fs.writeFileSync(masterListPath, JSON.stringify(masterList, null, 2));

    let msg = `✅ Success! Bulk Data collection complete. 🌐 Total Valid Countries Processed: ${processedCount}. 💾 Data securely saved inside 'app/data/world/'`;
    console.log(msg);
    return NextResponse.json({ message: msg, processed: processedCount });
}

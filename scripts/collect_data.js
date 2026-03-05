const fs = require('fs');
const path = require('path');
const https = require('https');

// Helper to fetch JSON from API
function fetchJson(url) {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'NodeJS/DataCollector' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
            });
        }).on('error', err => reject(err));
    });
}

// Helper to fetch Text (CSV, etc)
function fetchText(url) {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'NodeJS/DataCollector' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', err => reject(err));
    });
}

// Simple CSV Parser
function parseCSV(text) {
    const lines = text.split('\n');
    return lines.map(line => {
        const arr = [];
        let quote = false;
        let val = '';
        for (let i = 0; i < line.length; i++) {
            let c = line[i];
            if (c === '"' && !quote) {
                quote = true;
            } else if (c === '"' && quote) {
                quote = false;
            } else if (c === ',' && !quote) {
                arr.push(val.trim());
                val = '';
            } else {
                val += c;
            }
        }
        arr.push(val.trim());
        return arr;
    });
}

async function main() {
    console.log("📥 Starting World Bulk Data Automation Collector...");

    // 1. Fetch Global Cities Data
    console.log("--> Fetching global cities layout...");
    let allCountries = [];
    try {
        const countriesResp = await fetchJson('https://countriesnow.space/api/v0.1/countries');
        allCountries = countriesResp.data || [];
    } catch (e) {
        console.error("Failed to fetch cities API", e);
        return;
    }

    // 2. Fetch Global Airports Data
    console.log("--> Fetching global airports bulk data (OurAirports)...");
    let airportsByCountry = {};
    try {
        const airportsCsv = await fetchText('https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/airports.csv');
        const parsedAirports = parseCSV(airportsCsv);

        // CSV Format: id,ident,type,name,latitude_deg,longitude_deg,elevation_ft,continent,iso_country,iso_region,municipality
        for (let i = 1; i < parsedAirports.length; i++) {
            const row = parsedAirports[i];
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
        // Will fallback to generic names if failed
    }

    // 3. Process and Output Per-Country Data
    console.log("--> Building internal filesystem database...");
    const outDir = path.join(__dirname, '../app/data/world');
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

    console.log(`✅ Success! Bulk Data collection complete.`);
    console.log(`🌐 Total Valid Countries Processed: ${processedCount}`);
    console.log(`💾 Data securely saved inside 'app/data/world/'`);
}

main().catch(console.error);

const fs = require('fs');
const path = require('path');

try {
    const dataPath = path.join(__dirname, 'app', 'data', 'world', 'master.json');
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

    // As per user request, exclude Israel if it is present
    const filteredData = data.filter(c => c.name.toLowerCase() !== 'israel');

    let totalCities = 0;
    filteredData.forEach(country => {
        totalCities += (country.totalCities || 0);
    });

    console.log(`Total Countries: ${filteredData.length}`);
    console.log(`Total Cities: ${totalCities}`);

    // Also count the number of services per city = 3 (Airports, Borders, Tourist Spots, Airport-to-Hotel) - wait, currently 4.
    // 1 country page, 1 city page, 4 service pages per city. 
    // Total pages approx: 
    // Countries = filteredData.length
    // City root pages = totalCities
    // Service pages = totalCities * 4 
    // Plus static pages
    console.log(`Total Estimated Pages (Country + City + Services): ${filteredData.length + totalCities + (totalCities * 4)}`);

} catch (error) {
    console.error(error);
}

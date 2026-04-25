export async function getGoldPrice(res) {
    const response = await fetch('https://api.gold-api.com/price/XAU')
    const data = await response.json()
    res.writeHead(200,{'Content-Type': 'application/json'})
    res.end(JSON.stringify({ price: data.price }))
}
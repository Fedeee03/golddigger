const livePrices = document.getElementById('live-prices')
const amount = document.getElementById('amount')
const investBtn = document.getElementById('invest')
const message = document.getElementById('message')


let currentPrice = 0

async function getPrice() {
    const response = await fetch('/gold-price')
    const data = await response.json()
    currentPrice = data.price
    livePrices.textContent = `$${data.price} / Oz*`
}

investBtn.addEventListener("click", async () => {
    const response = await fetch('/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amount.value, goldPrice: currentPrice })
    })
    
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'receipt.pdf'
    a.click()
    URL.revokeObjectURL(url)
})

getPrice()
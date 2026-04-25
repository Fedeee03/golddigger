const livePrices = document.getElementById('live-prices')
const amount = document.getElementById('amount')
const investBtn = document.getElementById('invest')
const message = document.getElementById('message')


async function getPrice() {
    const response = await fetch('/gold-price')
    const data = await response.json()
    livePrices.textContent = `${data.price} / Oz`
}

investBtn.addEventListener("click", async () => {
    const response = await fetch('/purchase', {method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amount.value })})
    const data = await response.json()
    message.textContent = data.message
})

getPrice()
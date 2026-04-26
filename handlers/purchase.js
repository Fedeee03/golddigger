import fs from 'node:fs/promises'
import path from 'node:path'
import { generatePDF } from './generatePDF.js'

const __dirname = import.meta.dirname

export async function purchase(req, res) {
    let body = ''
    req.on('data', chunk => body += chunk)
    req.on('end', async () => {
        const date = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Cordoba' })
        const { amount, goldPrice } = JSON.parse(body)
        generatePDF(res, amount, goldPrice, date)
        await fs.appendFile(path.join(__dirname, '..', 'purchases.txt'), `\nFecha de compra: ${date} \nMonto invertido: $${amount}\n-------------------------------------`)
    })
}
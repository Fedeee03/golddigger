import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import mime from 'mime-types'
import {getGoldPrice} from './handlers/getGoldPrice.js'
import {purchase} from './handlers/purchase.js'

const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {

    if (req.url === '/gold-price') {
       await getGoldPrice(res)
    } 
    else if (req.url === '/purchase' && req.method === 'POST') {
        purchase(req, res)
    }else {
        try {
            const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url)
            const contentType = mime.lookup(filePath) || 'text/plain'
            const content = await fs.readFile(filePath)
            res.writeHead(200, { 'Content-Type': contentType })
            res.end(content)
        } catch (err) {
            const content = await fs.readFile(path.join(__dirname, 'public', '404.html'))
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end(content)
        }
    }
})

server.listen(3000, () => {
    console.log('Server running on: http://localhost:3000')
})
import PDFDocument from 'pdfkit'

export function generatePDF(res, amount, goldPrice, date) {
    res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=receipt.pdf'
    })

    const doc = new PDFDocument()
    doc.pipe(res)
    doc.fontSize(25).text('GoldDigger - Transaction Receipt')
    doc.moveDown()
    doc.fontSize(12).text(`Date: ${date}`)
    doc.text(`Amount invested: $${amount}`)
    doc.text(`Gold price: $${goldPrice} / Oz`)
    doc.text(`Gold purchase: ${amount/goldPrice} Oz`)
    doc.moveDown()
    doc.text('Thank you for investing with GoldDigger!')
    doc.end()
}
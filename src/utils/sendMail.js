import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, 
  auth: {
    user: 'sheikgredoan99@gmail.com',
    pass: 'xemd cwgc nhgf jsns',
  },
})

export async function mail(to, subject, text = '', html) {

  const info = await transporter.sendMail({
    from: '"Sheikh Redoan 😊" <sheikgredoan99@gmail.com>', 
    to, 
    subject, 
    text, 
    html, 
  })

  console.log('Message sent: %s', info.messageId)
}

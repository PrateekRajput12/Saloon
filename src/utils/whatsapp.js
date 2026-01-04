// WhatsApp utility functions

export const whatsappNumber = '919876543210' // Replace with actual WhatsApp number

export const openWhatsApp = (message = '') => {
  const encodedMessage = encodeURIComponent(message)
  const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
  window.open(url, '_blank')
}

export const generateBookingMessage = (serviceName, date, time, name = '') => {
  let message = `Hello, I would like to book a ${serviceName}`
  
  if (date) {
    message += ` on ${date}`
  }
  
  if (time) {
    message += ` at ${time}`
  }
  
  if (name) {
    message += `. My name is ${name}.`
  } else {
    message += '.'
  }
  
  return message
}


// Set sales and business numbers when they are provided by the business.
export const contactNumbers = {
  customerCare: '+916269463325',
  salesEnquiry: '',
  businessEnquiry: '',
}

export const formatPhone = (phone) => {
  if (!phone) return 'To be provided'
  return phone.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')
}

const firstValue = (address, keys) => {
  for (const key of keys) if (address?.[key]) return address[key]
  return ''
}

export function normalizeNominatimResult(result) {
  const addressParts = result?.address || {}
  const latitude = Number(result?.lat)
  const longitude = Number(result?.lon)
  return {
    address: result?.display_name || '',
    locality: firstValue(addressParts, ['neighbourhood', 'suburb', 'quarter', 'hamlet', 'city_district', 'village']),
    city: firstValue(addressParts, ['city', 'town', 'municipality', 'village', 'county']),
    state: addressParts.state || '',
    pincode: addressParts.postcode || '',
    latitude,
    longitude,
  }
}

export function validateLocation(details) {
  const errors = {}
  if (!details.address?.trim()) errors.address = 'Complete Address is required.'
  if (!details.locality?.trim()) errors.locality = 'Area / Locality is required.'
  if (!details.city?.trim()) errors.city = 'City is required.'
  if (!details.state?.trim()) errors.state = 'State is required.'
  if (!/^\d{6}$/.test(details.pincode || '')) errors.pincode = 'Enter a valid 6-digit Indian PIN code.'
  if (details.latitude === null || details.latitude === undefined || details.longitude === null || details.longitude === undefined
    || !Number.isFinite(Number(details.latitude)) || !Number.isFinite(Number(details.longitude))) {
    errors.address = errors.address || 'Select a verified address or use your current location.'
  }
  return errors
}

export function validateRegistration(details, locationVerified) {
  const errors = {}
  if (!details.fullName?.trim()) errors.fullName = 'Full Name is required.'
  if (!/^\d{10}$/.test(details.mobile || '')) errors.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email || '')) errors.email = 'Enter a valid email address.'
  Object.assign(errors, validateLocation(details))
  if (!locationVerified) errors.address = 'Select a verified address suggestion or use your current location.'
  return errors
}

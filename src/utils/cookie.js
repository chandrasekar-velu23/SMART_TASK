
export const setCookie = (name, value, days = null) => {
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`

  if (days) {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    cookieString += `; expires=${date.toUTCString()}`
  }

  cookieString += '; path=/'
  document.cookie = cookieString
}


export const getCookie = (name) => {
  const nameEQ = encodeURIComponent(name) + '='
  const cookies = document.cookie.split(';')

  for (let cookie of cookies) {
    cookie = cookie.trim()
    if (cookie.startsWith(nameEQ)) {
      return decodeURIComponent(cookie.substring(nameEQ.length))
    }
  }

  return null
}


export const removeCookie = (name) => {
  setCookie(name, '', -1)
}

export const hasCookie = (name) => {
  return getCookie(name) !== null
}

const fields = [...document.querySelectorAll('input')]
for (const field of fields) field.oninput = () => field.setCustomValidity('')
document.querySelector('form').onsubmit = event => {
  event.preventDefault()
  const names = fields.map(field => field.value.trim().replace(/\s+/g,' '))
  for (const [i, name] of names.entries()) {
    if (!/^\p{L}[\p{L}\p{M}]*(?:[ ’'-]\p{L}[\p{L}\p{M}]*)*$/u.test(name)) {
      fields[i].setCustomValidity('Lütfen bu alana geçerli bir isim yazın.')
      return fields[i].reportValidity()
    }
  }
  const message = 'Merhaba, ben İlknur Hoca referansıyla kayıt olmak istiyorum.\nAdım: '+names[0]+'\nSoyadım: '+names[1]
  location.href = 'https://wa.me/905315600220?text='+encodeURIComponent(message)
}

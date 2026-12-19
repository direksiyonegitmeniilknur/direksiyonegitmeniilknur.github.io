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
  const button = event.target.querySelector('button')
  if (button.disabled) return
  button.disabled = true
  setTimeout(() => {button.disabled = false}, 5000)
  const endpoint='https://ilknur-form-bildirim.direksiyonegitmeniilknur.workers.dev/kayit'
  const notification = fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}).then(status=>status.ok && fetch(endpoint, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({ad:names[0],soyad:names[1]}),
    keepalive:true, credentials:'omit', referrerPolicy:'no-referrer'
  })).catch(()=>{})
  const whatsapp = 'https://wa.me/905011001915?text='+encodeURIComponent(message)
  Promise.race([notification,new Promise(resolve=>setTimeout(resolve,1800))]).then(()=>{location.href=whatsapp})
}

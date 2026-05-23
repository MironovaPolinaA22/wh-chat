export async function sendMessage(
  idInstance: string,
  apiTokenInstance: string,
  chatId: string,
  message: string
) {
  const url = `https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiTokenInstance}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chatId, message }),
  })
  return res.json()
}

export async function receiveNotification(
  idInstance: string,
  apiTokenInstance: string
) {
  const url = `https://api.green-api.com/waInstance${idInstance}/receiveNotification/${apiTokenInstance}`
  const res = await fetch(url)
  return res.json()
}

export async function deleteNotification(
  idInstance: string,
  apiTokenInstance: string,
  receiptId: number
) {
  const url = `https://api.green-api.com/waInstance${idInstance}/deleteNotification/${apiTokenInstance}/${receiptId}`
  await fetch(url, { method: 'DELETE' })
}
import { useState } from 'react'
import CryptoJS from 'crypto-js'

function App() {
  const [plainText, setPlainText] = useState('')
  const [encryptedText, setEncryptedText] = useState('')
  const [originalText, setOriginalText] = useState('')
  const [secretKey, setSecretKey] = useState('')

  const handleEncrypt = () => {
    if (!plainText) {
      setEncryptedText('Ingresa un texto plano para cifrar.')
      return
    }

    if (!secretKey) {
      setEncryptedText('Ingresa una llave secreta.')
      return
    }

    const cipherText = CryptoJS.AES.encrypt(plainText, secretKey).toString()
    setEncryptedText(cipherText)
    setOriginalText('')
  }

  const handleDecrypt = () => {
    if (!encryptedText) {
      setOriginalText('No hay texto cifrado para descifrar.')
      return
    }

    if (!secretKey) {
      setOriginalText('Ingresa una llave secreta.')
      return
    }

    try {
      const bytes = CryptoJS.AES.decrypt(encryptedText, secretKey)
      const decrypted = bytes.toString(CryptoJS.enc.Utf8)

      if (!decrypted) {
        setOriginalText('No se pudo descifrar el texto.')
        return
      }

      setOriginalText(decrypted)
    } catch {
      setOriginalText('Texto cifrado inválido o formato incorrecto.')
    }
  }

  return (
    <main>
      <h1>Lab4 Cifrado Seguridad</h1>

      <p>Texto plano</p>
      <input
        value={plainText}
        onChange={(event) => setPlainText(event.target.value)}
        placeholder="Ingresa texto plano"
      />

      <p>Llave secreta</p>
      <input
        type="password"
        value={secretKey}
        onChange={(event) => setSecretKey(event.target.value)}
        placeholder="Ingresa llave secreta"
      />

      <button onClick={handleEncrypt}>Cifrar texto</button>

      <p>Texto cifrado:</p>
      <p>{encryptedText}</p>

      <button onClick={handleDecrypt}>Descifrar texto</button>

      <p>Texto original:</p>
      <p>{originalText}</p>
    </main>
  )
}

export default App

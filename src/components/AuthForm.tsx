import React, { useState } from 'react'

interface Props {
  onLogin: (idInstance: string, apiTokenInstance: string) => void
}

export const AuthForm: React.FC<Props> = ({ onLogin }) => {
  const [idInstance, setIdInstance] = useState('')
  const [apiTokenInstance, setApiTokenInstance] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onLogin(idInstance, apiTokenInstance)
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <input
        placeholder="idInstance"
        value={idInstance}
        onChange={(e) => setIdInstance(e.target.value)}
        style={{ padding: 8 }}
      />
      <input
        placeholder="apiTokenInstance"
        value={apiTokenInstance}
        onChange={(e) => setApiTokenInstance(e.target.value)}
        style={{ padding: 8 }}
        type="password"
      />
      <button type="submit" style={{ padding: 8 }}>Войти</button>
    </form>
  )
}
export default AuthForm;
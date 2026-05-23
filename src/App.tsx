import React, { useState } from 'react';
import { AuthForm } from './components/AuthForm';
import { Chat } from './components/Chat';

const App = () => {
  const [idInstance, setIdInstance] = useState('');
  const [apiTokenInstance, setApiTokenInstance] = useState('');

  if (!idInstance || !apiTokenInstance) {
    return (
      <div style={{ maxWidth: 400, margin: '50px auto' }}>
        <AuthForm onLogin={(id, token) => {
          setIdInstance(id);
          setApiTokenInstance(token);
        }}/>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <Chat idInstance={idInstance} apiTokenInstance={apiTokenInstance} />
    </div>
  );
};

export default App;
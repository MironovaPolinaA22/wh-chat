import React from 'react';

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ value, onChange, onSend }) => (
  <div style={{ display: 'flex' }}>
    <input
      style={{ flex: 1, padding: 8 }}
      placeholder="Введите сообщение"
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => {
        if (e.key === 'Enter') onSend();
      }}
    />
    <button style={{ padding: 8, marginLeft: 10 }} onClick={onSend}>
      Отправить
    </button>
  </div>
);

export default MessageInput;
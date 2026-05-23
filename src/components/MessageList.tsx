import React from 'react';
import { Message } from '../types/message';

interface MessageListProps {
  messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => (
  <div
    style={{
      flex: 1,
      border: '1px solid #ccc',
      padding: 10,
      overflowY: 'auto',
      marginBottom: 10
    }}
  >
    {messages.map((msg, i) => (
      <div
        key={i}
        style={{
          textAlign: msg.fromMe ? 'right' : 'left',
          marginBottom: 5
        }}
      >
        <span
          style={{
            backgroundColor: msg.fromMe ? '#dcf8c6' : '#fff',
            padding: 8,
            borderRadius: 5
          }}
        >
          {msg.text}
        </span>
      </div>
    ))}
  </div>
);

export default MessageList;
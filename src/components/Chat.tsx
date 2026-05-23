import React, { useState, useEffect } from 'react';
import { sendMessage, receiveNotification, deleteNotification } from '../api/greenApi';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { Message } from '../types/message';

interface Props {
  idInstance: string;
  apiTokenInstance: string;
}

export const Chat: React.FC<Props> = ({ idInstance, apiTokenInstance }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [chatId, setChatId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState('');
  const createChatId = (phone: string) => phone.replace(/\D/g, '') + '@c.us';

  useEffect(() => {
    if (!chatId) return;

    const interval = setInterval(async () => {
      try {
        const res = await receiveNotification(idInstance, apiTokenInstance);
        if (res && res.body && res.body.typeWebhook === 'incomingMessageReceived') {
          const incomingText = res.body.messageData.textMessageData?.textMessage;
          const senderId = res.body.senderData.chatId;
          if (incomingText && senderId === chatId) {
            setMessages(prev => [...prev, { fromMe: false, text: incomingText }]);
          }
          await deleteNotification(idInstance, apiTokenInstance, res.receiptId);
        }
      } catch (err) {
        console.error('Polling error', err);
      }
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [chatId, idInstance, apiTokenInstance]);

  const handleCreateChat = () => {
    const id = createChatId(phoneNumber);
    setChatId(id);
    setMessages([]);
  };

  const handleSendMessage = async () => {
    if (!chatId || !messageText.trim()) return;
    await sendMessage(idInstance, apiTokenInstance, chatId, messageText);
    setMessages(prev => [...prev, { fromMe: true, text: messageText }]);
    setMessageText('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '80vh' }}>
      {!chatId ? (
        <div style={{ marginBottom: 10 }}>
          <input
            placeholder="Введите номер, например 79001234567"
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          />
          <button onClick={handleCreateChat} style={{ marginTop: 10, padding: 8, width: '100%' }}>
            Создать чат
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <MessageList messages={messages} />
          <MessageInput
            value={messageText}
            onChange={setMessageText}
            onSend={handleSendMessage}
          />
        </div>
      )}
    </div>
  );
};

export default Chat;
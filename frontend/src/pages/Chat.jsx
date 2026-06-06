import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import api from '../utils/api';

let socket;

const Chat = () => {
  const { matchId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [receiverId, setReceiverId] = useState(null);
  const messagesEndRef = useRef(null);
  
  const { user } = useSelector((state) => state.auth);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    socket = io('http://localhost:5000');
    socket.emit('join_chat', matchId);

    const fetchMessages = async () => {
      try {
        const { data } = await api.get(`/messages/${matchId}`);
        setMessages(data);
        
        if (data.length > 0) {
           const otherMsg = data.find(m => m.senderId._id !== user._id);
           if (otherMsg) setReceiverId(otherMsg.senderId._id);
        }
        scrollToBottom();
      } catch (error) {
        console.error(error);
      }
    };
    fetchMessages();

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    });

    return () => {
      socket.disconnect();
    };
  }, [matchId, user._id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const { data } = await api.post('/messages', {
        matchId,
        receiverId: receiverId || 'unknown_for_now',
        content: newMessage
      });

      socket.emit('send_message', data);
      setMessages([...messages, data]);
      setNewMessage('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col pt-8 animate-fade-in px-4">
      <section className="flex-1 flex flex-col glass-card rounded-xl overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0px_20px_50px_rgba(0,0,0,0.5)] border border-white/20 dark:border-white/10">
        
        {/* Chat Top Bar */}
        <div className="px-lg py-md border-b border-outline-variant/20 flex justify-between items-center bg-white/40 dark:bg-slate-900/40">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {receiverId ? 'U' : 'AI'}
            </div>
            <div>
              <h3 className="font-bold text-on-surface dark:text-white font-body-lg text-body-lg leading-tight">Ownership Verification</h3>
              <p className="text-xs text-green-600 dark:text-green-400 font-label-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Secure Channel
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-3 bg-primary-container/10 p-2 rounded-lg border border-primary/20">
            <div className="text-right">
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider font-label-sm">Match ID</p>
              <p className="text-xs font-bold text-on-surface dark:text-slate-300 font-label-md">{matchId.substring(0, 8)}...</p>
            </div>
            <span className="material-symbols-outlined text-primary text-xl ml-2">verified</span>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-lg flex flex-col gap-6 bg-surface-container-lowest/50 dark:bg-slate-800/50">
          
          <div className="mx-auto my-2 max-w-md w-full">
            <div className="bg-gradient-to-r from-primary to-secondary p-[1px] rounded-xl">
              <div className="bg-surface dark:bg-slate-900 p-4 rounded-[11px] flex items-center gap-4">
                <div className="ai-pulse w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">psychology</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-primary font-label-sm">AI SYSTEM MESSAGE</p>
                  <p className="text-sm text-on-surface-variant dark:text-slate-400 font-body-md">Please use this secure channel to verify item details before arranging a handover. Do not share personal information prematurely.</p>
                </div>
              </div>
            </div>
          </div>

          {messages.map((msg, index) => {
            const isMe = msg.senderId._id === user._id;
            
            return (
              <div key={index} className={`flex flex-col gap-1 max-w-[80%] ${isMe ? 'items-end ml-auto' : 'items-start mr-auto'}`}>
                <div className={`p-4 shadow-sm ${
                  isMe 
                    ? 'bg-primary text-white rounded-2xl rounded-br-none shadow-primary/20' 
                    : 'bg-white dark:bg-slate-700 text-on-surface dark:text-white rounded-2xl rounded-bl-none border border-outline-variant/10'
                }`}>
                  {!isMe && <p className="text-xs font-bold mb-1 opacity-70">{msg.senderId.name}</p>}
                  <p className="font-body-md whitespace-pre-wrap">{msg.content}</p>
                </div>
                <div className={`flex items-center gap-1 ${isMe ? 'mr-1' : 'ml-1'}`}>
                  <span className="text-[10px] text-outline dark:text-slate-500 font-label-sm">
                    {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {isMe && <span className="material-symbols-outlined text-[14px] text-primary">done_all</span>}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-lg bg-white/60 dark:bg-slate-900/60 border-t border-outline-variant/20 dark:border-white/10 backdrop-blur-md">
          <form onSubmit={sendMessage} className="flex items-center gap-4 bg-surface dark:bg-slate-800 rounded-full border border-outline-variant/30 dark:border-slate-700 px-6 py-2 shadow-sm focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all">
            <button type="button" className="text-outline dark:text-slate-500 hover:text-primary transition-colors hidden sm:block">
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <input 
              className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface dark:text-white placeholder-outline dark:placeholder-slate-500 font-body-md py-2 outline-none" 
              placeholder="Type your message..." 
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <div className="flex items-center gap-3">
              <button type="submit" className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </form>
        </div>
        
      </section>
    </div>
  );
};

export default Chat;

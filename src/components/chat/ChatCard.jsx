import { useChat } from '../../context/ChatContext';
import { formatTime, getAvatarColor } from '../../data/mockData';
import Avatar from '../ui/Avatar';
import { Badge } from '../ui/index';
import { Users } from 'lucide-react';

export default function ChatCard({ chat, contacts = [] }) {
  const { activeChat, setActiveChat, markRead } = useChat();
  const isActive = activeChat === chat.id;

  const isGroup = chat.type === 'group';
  const participant = !isGroup ? contacts.find(c => c.id === chat.participantId) : null;

  const lastMsg = chat.messages[chat.messages.length - 1];
  const lastSenderContact = lastMsg ? contacts.find(c => c.id === lastMsg.senderId) : null;

  let preview = 'No messages yet';
  if (lastMsg) {
    const isMine = lastMsg.senderId !== chat.participantId && !isGroup;
    const senderName = isMine ? 'You' : (isGroup ? lastSenderContact?.name?.split(' ')[0] : null);
    preview = senderName ? `${senderName}: ${lastMsg.text}` : lastMsg.text;
  }

  const handleClick = () => {
    setActiveChat(chat.id);
    markRead(chat.id);
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all duration-150"
      style={isActive
        ? { background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(139,92,246,0.25)' }
        : { border: '1px solid transparent' }
      }
      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
    >
      {isGroup ? (
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
        >
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(chat.name)} flex items-center justify-center ring-2 ring-purple-500/20`}>
            <Users className="w-4 h-4 text-white" />
          </div>
        </div>
      ) : (
        <Avatar user={participant || { name: 'Unknown', avatar: null }} size="md" showStatus />
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium truncate text-gray-200">
            {isGroup ? chat.name : (participant?.name || 'Unknown')}
          </span>
          {lastMsg && (
            <span className="text-xs text-gray-600 flex-shrink-0">{formatTime(lastMsg.ts)}</span>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <p className="text-xs text-gray-600 truncate">{preview}</p>
          <Badge count={chat.unread} />
        </div>
      </div>
    </div>
  );
}

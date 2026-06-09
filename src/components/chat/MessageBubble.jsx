import { formatFullTime, getAvatarColor } from '../../data/mockData';
import Avatar from '../ui/Avatar';
import { Check, CheckCheck } from 'lucide-react';

function ReadReceipt({ status }) {
  if (status === 'sent') return <Check className="w-3 h-3 text-gray-600" />;
  if (status === 'delivered') return <CheckCheck className="w-3 h-3 text-gray-500" />;
  if (status === 'read') return <CheckCheck className="w-3 h-3 text-purple-400" />;
  return null;
}

export default function MessageBubble({ message, showAvatar, isGroup, contacts = [], currentUserId }) {
  const isMine = message.senderId === currentUserId;
  const sender = contacts.find(c => c.id === message.senderId);

  return (
    <div className={`flex items-end gap-2 mb-1 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isMine && (
        showAvatar
          ? <Avatar user={sender || { name: 'User' }} size="sm" className="mb-1 flex-shrink-0" />
          : <div className="w-8 flex-shrink-0" />
      )}

      <div className={`flex flex-col gap-0.5 max-w-xs sm:max-w-sm md:max-w-md ${isMine ? 'items-end' : 'items-start'}`}>
        {!isMine && isGroup && showAvatar && sender && (
          <span className="text-xs text-purple-400 font-medium px-1">{sender.name?.split(' ')[0]}</span>
        )}

        <div
          className={`px-4 py-2.5 rounded-2xl ${isMine ? 'rounded-br-sm' : 'rounded-bl-sm'}`}
          style={isMine
            ? { background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }
            : { background: '#16162a', border: '1px solid rgba(42,42,74,0.6)' }
          }
        >
          <p className="text-sm text-white leading-relaxed break-words whitespace-pre-wrap">{message.text}</p>
        </div>

        <div className={`flex items-center gap-1 px-1 ${isMine ? 'flex-row-reverse' : ''}`}>
          <span className="text-xs" style={{ color: '#4b5563' }}>{formatFullTime(message.ts)}</span>
          {isMine && <ReadReceipt status={message.status} />}
        </div>
      </div>
    </div>
  );
}

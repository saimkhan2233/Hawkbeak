import Avatar from '../ui/Avatar';
import { getUserById } from '../../data/mockData';

export default function TypingIndicator({ user }) {
  return (
    <div className="flex items-end gap-2 mb-2 animate-fade-in">
      <Avatar user={user} size="sm" className="mb-1" />
      <div className="message-received px-4 py-3 rounded-2xl rounded-bl-sm">
        <div className="flex items-center gap-1">
          <span className="dot-1 w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
          <span className="dot-2 w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
          <span className="dot-3 w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
        </div>
      </div>
    </div>
  );
}

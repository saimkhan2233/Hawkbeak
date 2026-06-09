import { getAvatarColor } from '../../data/mockData';

export default function Avatar({ user, size = 'md', showStatus = false, className = '' }) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-2xl',
    '2xl': 'w-20 h-20 text-3xl',
  };

  const statusSizes = { xs: 'w-1.5 h-1.5', sm: 'w-2 h-2', md: 'w-2.5 h-2.5', lg: 'w-3 h-3', xl: 'w-3.5 h-3.5' };
  const statusColors = { online: 'bg-emerald-400', away: 'bg-amber-400', offline: 'bg-gray-500' };

  const name = user?.name || '?';
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const gradientClass = getAvatarColor(name);

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt={name}
          className={`${sizes[size]} rounded-full object-cover ring-2 ring-purple-500/20`}
        />
      ) : (
        <div className={`${sizes[size]} rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center font-semibold text-white ring-2 ring-purple-500/20`}>
          {initials}
        </div>
      )}
      {showStatus && user?.status && (
        <span className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[user.status] || 'bg-gray-500'} rounded-full ring-2 ring-void`} />
      )}
    </div>
  );
}

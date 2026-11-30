import React, { useEffect, useState } from 'react';
import { getInitials } from '../utils/examUtils';

interface ProfileAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-16 h-16 text-xl',
  xl: 'w-24 h-24 text-2xl',
};

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  name,
  avatarUrl,
  size = 'md',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [avatarUrl]);

  const showImage = Boolean(avatarUrl) && !hasError;

  return (
    <div
      className={`rounded-full overflow-hidden bg-blue-600 text-white flex items-center justify-center font-bold tracking-tight shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {showImage ? (
        <img
          src={avatarUrl}
          alt={`Foto profil ${name}`}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-[50%_20%]"
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
};

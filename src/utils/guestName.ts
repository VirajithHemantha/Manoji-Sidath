/** Couple names used in generated invitation messages. */
export const GROOM_NAME = 'Sidath';
export const BRIDE_NAME = 'Manoji';

export const GUEST_PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;

/**
 * Combine a prefix and a guest name into the name shown to the guest.
 * "Dear" is a greeting style, not a title, so it is never part of the name:
 * the message already starts with "Dear".
 */
export function formatDisplayName(prefix: string, name: string): string {
  const cleanName = name.trim().replace(/\s+/g, ' ');
  if (!cleanName) return '';

  switch (prefix.trim()) {
    case 'Family':
      return `${cleanName} and Family`;
    case 'Dear':
    case '':
      return cleanName;
    default:
      return `${prefix.trim()} ${cleanName}`;
  }
}

/** Personalised link: {origin}/{display name}, safely URL-encoded. */
export function buildInviteUrl(origin: string, displayName: string): string {
  return `${origin}/${encodeURIComponent(displayName)}`;
}

/**
 * Read the guest's display name from the current URL.
 * New links carry it in the path (/Mr.%20Sanjaya); older links used ?title=&name=.
 */
export function readDisplayNameFromLocation(location: Location): string {
  const path = location.pathname.replace(/^\/+|\/+$/g, '');
  if (path && path.toLowerCase() !== 'admin') {
    try {
      return decodeURIComponent(path).trim().slice(0, 120);
    } catch {
      return '';
    }
  }

  const params = new URLSearchParams(location.search);
  return formatDisplayName(params.get('title') || '', params.get('name') || '');
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;
}

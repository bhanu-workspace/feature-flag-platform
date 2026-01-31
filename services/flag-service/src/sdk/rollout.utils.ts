import * as crypto from 'crypto';

export function isInRollout(
  userId: string,
  flagKey: string,
  rolloutPercent: number,
): boolean {
  const hash = crypto
    .createHash('md5')
    .update(userId + flagKey)
    .digest('hex');

  const bucket = parseInt(hash.substring(0, 2), 16) % 100;
  return bucket < rolloutPercent;
}

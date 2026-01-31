import { Injectable } from '@nestjs/common';
import { FlagsService } from '../flags/flags.service';
import { isInRollout } from './rollout.utils';

@Injectable()
export class SdkService {
  constructor(private readonly flags: FlagsService) {}

  async evaluate(userId: string, role: string) {
    const allFlags = await this.flags.findAll();

    const result: Record<string, boolean> = {};

    for (const flag of allFlags) {
      let enabled = false;

      if (!flag.enabled) {
        enabled = false;
      } else if (flag.targetedUsers?.includes(userId)) {
        enabled = true;
      } else if (flag.allowedRoles?.includes(role)) {
        enabled = true;
      } else {
        enabled = isInRollout(
          userId,
          flag.key,
          flag.rolloutPercent ?? 0,
        );
      }

      result[flag.key] = enabled;
    }

    return result;
  }
}

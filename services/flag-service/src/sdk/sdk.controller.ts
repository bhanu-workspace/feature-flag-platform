import { Controller, Get, Query } from '@nestjs/common';
import { SdkService } from './sdk.service';

@Controller('sdk')
export class SdkController {
  constructor(private readonly sdk: SdkService) {}

  @Get('flags')
  getFlags(
    @Query('userId') userId: string,
    @Query('role') role: string,
  ) {
    return this.sdk.evaluate(userId, role);
  }
}

import { Module } from '@nestjs/common';
import { SdkService } from './sdk.service';
import { SdkController } from './sdk.controller';
import { FlagsModule } from 'src/flags/flags.module';

@Module({
  imports: [FlagsModule],
  providers: [SdkService],
  controllers: [SdkController]
})
export class SdkModule {}

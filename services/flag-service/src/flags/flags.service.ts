import { Injectable, NotFoundException } from '@nestjs/common';
import { FeatureFlag, FeatureFlagDocument } from './flags.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateFlagDto } from './flags.dto';

@Injectable()
export class FlagsService {
    constructor(
    @InjectModel(FeatureFlag.name)
    private flagModel: Model<FeatureFlagDocument>,
  ) {}

  create(dto){
    const res = this.flagModel.create(dto);
    return res;
  }

  findAll(){
    const flags = this.flagModel.find().lean();
    return flags;
  }

   async update(key: string, dto: Partial<CreateFlagDto>) {
    const flag = await this.flagModel.findOneAndUpdate({ key }, dto, { new: true });
    if (!flag) throw new NotFoundException('Flag not found');
    return flag;
  }

   async remove(key: string) {
    const res = await this.flagModel.findOneAndDelete({ key });
    if (!res) throw new NotFoundException('Flag not found');
    return { deleted: true };
  }
}

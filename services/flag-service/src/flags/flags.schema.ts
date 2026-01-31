import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FeatureFlagDocument = FeatureFlag & Document;

@Schema({ timestamps: true })
export class FeatureFlag {
  @Prop({ unique: true, required: true })
  key: string;

  @Prop({ default: false })
  enabled: boolean;

  @Prop({ default: 0, min: 0, max: 100 })
  rolloutPercent: number;

  @Prop({ type: [String], default: [] })
  allowedRoles: string[];

  @Prop({ type: [String], default: [] })
  targetedUsers: string[];
}

export const FeatureFlagSchema = SchemaFactory.createForClass(FeatureFlag);

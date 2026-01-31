import { IsBoolean, IsInt, IsString, Max, Min, IsArray } from 'class-validator';

export class CreateFlagDto {
  @IsString()
  key: string;

  @IsBoolean()
  enabled: boolean;

  @IsInt()
  @Min(0)
  @Max(100)
  rolloutPercent: number;

  @IsArray()
  allowedRoles: string[];

  @IsArray()
  targetedUsers: string[];
}

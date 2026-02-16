import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { CreateApplicationDto } from './create-application.dto';

export enum ApplicationStatusDto {
  CREATED = 'CREATED',
  INWORK = 'INWORK',
  CLOSED = 'CLOSED',
}

export class UpdateApplicationDto extends PartialType(CreateApplicationDto) {
  @IsOptional()
  @IsEnum(ApplicationStatusDto)
  status?: ApplicationStatusDto;
}

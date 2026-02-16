import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAboutDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(8000)
  description: string;
}

import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreatePartnerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  country: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2048)
  image: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description: string;
}

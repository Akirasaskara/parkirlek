import { PartialType } from '@nestjs/mapped-types';
import { CreateParkirDto } from './create-parkir.dto';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateParkirDto extends PartialType(CreateParkirDto) {
    @IsNotEmpty()
    @IsNumber()
    durasi: number;
}

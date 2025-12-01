import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UsePipes, ValidationPipe, Put } from '@nestjs/common';
import { ParkirService } from './parkir.service';
import { CreateParkirDto } from './dto/create-parkir.dto';
import { UpdateParkirDto } from './dto/update-parkir.dto';
import { QueryParkirDto } from './dto/query-parkir.dto';

@Controller('parkir')
export class ParkirController {
  constructor(private readonly parkirService: ParkirService) {}

  @Post()
  create(@Body() createParkirDto: CreateParkirDto) {
    return this.parkirService.create(createParkirDto);
  }

  @Get()
  @UsePipes(new ValidationPipe)
  findAll(@Query() queryParkirDto: QueryParkirDto) {
    // console.log(queryParkirDto.page)
    return this.parkirService.findAll(queryParkirDto);
  }

  @Get('total')
  total() {
    return this.parkirService.getTotal();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.parkirService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateParkirDto: UpdateParkirDto) {
    return this.parkirService.update(+id, updateParkirDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.parkirService.remove(+id);
  }
}
  
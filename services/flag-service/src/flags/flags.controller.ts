import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { FlagsService } from './flags.service';
import { CreateFlagDto } from './flags.dto';

@Controller('flags')
export class FlagsController {
    constructor(private flagService: FlagsService){}

    @Post()
    create(@Body() dto: CreateFlagDto){
        return this.flagService.create(dto);
    }

    @Get()
    findAll(){
        return this.flagService.findAll();
    }

    @Put(':key')
    update(@Param('key') key: string, @Body() dto: Partial<CreateFlagDto>){
        return this.flagService.update(key, dto)
    }

    @Delete(':key')
    remove(@Param('key') key: string){
        return this.flagService.remove(key);
    }
}

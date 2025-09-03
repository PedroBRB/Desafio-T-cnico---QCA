import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';

@Controller('categories')
export class CategoriesController {
  private readonly logger = new Logger(CategoriesController.name);

  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    this.logger.log(`Criando categoria: ${createCategoryDto.name}`);
    const category = await this.categoriesService.create(createCategoryDto);
    this.logger.log(`Categoria criada com ID: ${category.id}`);
    return category;
  }

  @Get()
  async findAll() {
    return await this.categoriesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.categoriesService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    this.logger.log(`Atualizando categoria ID: ${id}`);
    const category = await this.categoriesService.update(id, updateCategoryDto);
    this.logger.log(`Categoria ${id} atualizada`);
    return category;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    this.logger.log(`Removendo categoria ID: ${id}`);
    await this.categoriesService.remove(id);
    this.logger.log(`Categoria ${id} removida`);
  }
}

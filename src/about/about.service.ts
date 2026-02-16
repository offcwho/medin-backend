import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAboutDto } from './dto/create-about.dto';
import { UpdateAboutDto } from './dto/update-about.dto';

@Injectable()
export class AboutService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateAboutDto) {
    return this.prisma.about.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.about.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const about = await this.prisma.about.findUnique({
      where: { id },
    });

    if (!about) {
      throw new NotFoundException(`About #${id} not found`);
    }

    return about;
  }

  async update(id: number, dto: UpdateAboutDto) {
    await this.findOne(id);

    return this.prisma.about.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.about.delete({
      where: { id },
    });
  }
}

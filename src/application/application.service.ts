import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ApplicationService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateApplicationDto) {
    return this.prisma.applications.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.applications.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const application = await this.prisma.applications.findUnique({
      where: { id },
    });

    if (!application) {
      throw new NotFoundException(`Application #${id} not found`);
    }

    return application;
  }

  async update(id: number, updateApplicationDto: UpdateApplicationDto) {
    await this.findOne(id);

    return this.prisma.applications.update({
      where: { id },
      data: updateApplicationDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.applications.delete({
      where: { id },
    });
  }
}

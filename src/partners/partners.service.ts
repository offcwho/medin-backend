import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePartnerDto } from './dto/create-partner.dto';
import { UpdatePartnerDto } from './dto/update-partner.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PartnersService {
  constructor(private prisma: PrismaService) {}

  create(createPartnerDto: CreatePartnerDto) {
    return this.prisma.partners.create({
      data: createPartnerDto,
    });
  }

  findAll() {
    return this.prisma.partners.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const partner = await this.prisma.partners.findUnique({
      where: { id },
    });

    if (!partner) {
      throw new NotFoundException(`Partner #${id} not found`);
    }

    return partner;
  }

  async update(id: number, updatePartnerDto: UpdatePartnerDto) {
    await this.findOne(id);

    return this.prisma.partners.update({
      where: { id },
      data: updatePartnerDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.partners.delete({
      where: { id },
    });
  }
}

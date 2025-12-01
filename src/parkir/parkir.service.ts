import { Injectable } from '@nestjs/common';
import { CreateParkirDto } from './dto/create-parkir.dto';
import { UpdateParkirDto } from './dto/update-parkir.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueryParkirDto } from './dto/query-parkir.dto';

@Injectable()
export class ParkirService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createParkirDto: CreateParkirDto) {
    try {
      let tarifParkir = 0;
      const { platNomor, jenisKendaraan, durasi } = createParkirDto;

      if (jenisKendaraan === 'roda2') {
        if (durasi === 1) {
          tarifParkir = 3000;
        } else {
          tarifParkir = 3000 + (durasi - 1) * 2000;
        }
      } else {
        if (durasi === 1) {
          tarifParkir = 6000;
        } else {
          tarifParkir = 6000 + (durasi - 1) * 4000;
        }
      }

      const createParkir = await this.prisma.parkir.createMany({
        data: {
          platNomor,
          jenisKendaraan,
          durasi,
          total: tarifParkir,
        },
      });
      return {
        success: true,
        message: 'Parkir berhasil dibuat',
        data: createParkir,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal membuat parkir',
        error: error.message,
      };
    }
  }

  async findAll(queryParkirDto: QueryParkirDto) {
    try {
      const skip = queryParkirDto.page ? (Number(queryParkirDto.page) - 1) * Number(10) : undefined
      console.log(skip)
      const getParkir = await this.prisma.parkir.findMany({
        where: {
          OR: [
            { platNomor: { contains: queryParkirDto.search || '' } },
            { jenisKendaraan: { equals: queryParkirDto.jenisKendaraan || undefined } },
            { durasi: { equals: Number(queryParkirDto.search) || undefined } },
          ],
        },
        take: Number(queryParkirDto.limit) || 10,
        skip: skip,
      });
      return {
        success: true,
        message: 'Data parkir berhasil diambil',
        data: getParkir,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal mengambil data parkir',
        error: error.message,
      };
    }
  }

  async findOne(id: number) {
    try {
      const getParkir = await this.prisma.parkir.findFirst({
        where: { id },
      });
      return {
        success: true,
        message: 'Data parkir berhasil diambil',
        data: getParkir,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal mengambil data parkir',
        error: error.message,
      };
    }
  }

  async getTotal() {
    try {
      const getTotalParkir = await this.prisma.parkir.aggregate({
        _sum: { total: true },
      });
      return {
        success: true,
        message: 'Total pendapatan berhasil diambil',
        data: getTotalParkir,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal mengambil total pendapatan',
        error: error.message,
      };
    }
  }

  async update(id: number, updateParkirDto: UpdateParkirDto) {
    try {
      const findParkir = await this.prisma.parkir.findFirst({
        where: { id },
      });
      const { durasi } = updateParkirDto;
      let tarifParkir = findParkir?.total;

      if (findParkir?.jenisKendaraan === 'roda2') {
        if (findParkir.durasi === 1 && findParkir.durasi === durasi) {
          return {
            success: true,
            message: 'Tidak ada perubahan pada data parkir',
          };
        } else if (findParkir.durasi !== durasi) {
          tarifParkir = findParkir.durasi + (findParkir?.durasi || 0) * 2000;
        }
      } else {
        if (findParkir?.durasi === 1 && findParkir.durasi === durasi) {
          return {
            success: true,
            message: 'Tidak ada perubahan pada data parkir',
          };
        } else if (findParkir!.durasi !== durasi) {
          tarifParkir =
            findParkir!.durasi + (durasi! - (findParkir?.durasi || 0)) * 4000;
        }
      }

      if (!findParkir) {
        return {
          success: false,
          message: 'Parkir tidak ditemukan',
        };
      }
      await this.prisma.parkir.update({
        where: { id },
        data: updateParkirDto,
      });
      return {
        success: true,
        message: 'Parkir berhasil diperbarui',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal memperbarui data parkir',
        error: error.message,
      };
    }
  }

  async remove(id: number) {
    try {
      const findParkir = await this.prisma.parkir.findFirst({
        where: { id },
      });
      if (!findParkir) {
        return {
          success: false,
          message: 'Parkir tidak ditemukan',
        };
      }
      await this.prisma.parkir.delete({
        where: { id },
      });
      return {
        success: true,
        message: 'Parkir berhasil dihapus',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Gagal menghapus data parkir',
        error: error.message,
      };
    }
  }
}

// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../prisma/prisma.service';

// @Injectable()
// export class UsersService {
//   constructor(private prisma: PrismaService) {}

//   async create(email: string, hashedPassword: string) {
//     return this.prisma.user.create({
//       data: {
//         email,
//         password: hashedPassword,
//       },
//     });
//   }

//   async findByEmail(email: string) {
//     return this.prisma.user.findUnique({
//       where: { email },
//     });
//   }
// }

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // Get all users
  async findAll() {
    return this.prisma.user.findMany();
  }

  // Get a single user by ID
  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // Create a new user
  async create(email: string, hashedPassword: string) {
    return this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
  }

  // Optional: Find user by email (useful for auth)
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}

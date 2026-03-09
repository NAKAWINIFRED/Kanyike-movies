// import { Module } from '@nestjs/common';
// import { UsersService } from './users.service';
// import { UsersController } from './users.controller';
// import { PrismaService } from '../prisma/prisma.service';

// @Module({
//   controllers: [UsersController],
//   providers: [UsersService, PrismaService],
//   exports: [UsersService], // IMPORTANT
// })
// export class UsersModule {}

import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService, PrismaService],
  exports: [UsersService], // Allow AuthModule to use UsersService
})
export class UsersModule {}


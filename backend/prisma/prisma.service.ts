// import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
// import { PrismaClient } from '@prisma/client';

// @Injectable()
// export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
//   async onModuleInit() {
//     await this.$connect();
//   }

//   async onModuleDestroy() {
//     await this.$disconnect();
//   }
// }
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  constructor(){
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL!,
    });
    super();
  }

  async onModuleInit() {
    await this.$connect();
    console.log('Prisma connected');
  }                                                                                                     

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Prisma disconnected');
  }
}



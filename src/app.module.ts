import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Module({
  imports: [
    // Makes ConfigService available everywhere (reads .env)
    ConfigModule.forRoot({ isGlobal: true }),
    // Global Prisma access
    PrismaModule,
    UsersModule,
    AuthModule,
  ],
  providers: [
    // Apply JWT guard to ALL routes — use @Public() to opt-out
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}

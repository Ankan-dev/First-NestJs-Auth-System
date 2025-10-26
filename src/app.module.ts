import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [AuthModule,ConfigModule.forRoot({
    isGlobal: true,
  }), UserModule,MongooseModule.forRoot(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

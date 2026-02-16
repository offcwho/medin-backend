import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApplicationModule } from './application/application.module';
import { PartnersModule } from './partners/partners.module';
import { AboutModule } from './about/about.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ApplicationModule, PartnersModule, AboutModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

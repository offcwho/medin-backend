import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  private getCredentials() {
    return {
      email: process.env.DASHBOARD_EMAIL ?? 'admin@example.com',
      password: process.env.DASHBOARD_PASSWORD ?? 'admin123',
    };
  }

  async login(email: string, password: string) {
    const credentials = this.getCredentials();

    if (email !== credentials.email || password !== credentials.password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = await this.jwtService.signAsync({
      sub: 'dashboard-admin',
      email,
    });

    return { accessToken: token };
  }
}

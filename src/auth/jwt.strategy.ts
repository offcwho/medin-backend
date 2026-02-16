import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

interface JwtPayload {
  sub: string;
  email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request) => request?.cookies?.dashboard_access_token ?? null,
      ]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'dev_dashboard_secret',
    });
  }

  validate(payload: JwtPayload) {
    if (!payload?.sub || payload.sub !== 'dashboard-admin') {
      throw new UnauthorizedException('Invalid auth token');
    }

    return {
      sub: payload.sub,
      email: payload.email,
    };
  }
}

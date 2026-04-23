import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { Public } from './decorators/public.decorator';
import { RegisterDto } from './dto/register.dto';
import { LocalAuthGuard } from './guards/local-auth.guard';
import type { SafeUser } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /auth/login
   * LocalStrategy validates email + password before this handler runs.
   */
  @Public()
  @UseGuards(LocalAuthGuard)
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@CurrentUser() user: SafeUser) {
    return this.authService.login(user);
  }

  /**
   * POST /auth/register
   * Creates a new account and immediately returns a signed JWT.
   */
  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  /**
   * GET /auth/me
   * Returns the profile of the currently authenticated user.
   * Protected by the global JwtAuthGuard.
   */
  @Get('me')
  getProfile(@CurrentUser() user: SafeUser) {
    return this.authService.getProfile(user.id);
  }
}

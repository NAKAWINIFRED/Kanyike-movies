// import { Controller, Post, Body } from '@nestjs/common';
// import { AuthService } from './auth.service';

// @Controller('auth')
// export class AuthController {
//   constructor(private authService: AuthService) {}

//   @Post('register')
//   register(@Body() body: { email: string; password: string }) {
//     return this.authService.register(body.email, body.password);
//   }

//   @Post('login')
//   login(@Body() body: { email: string; password: string }) {
//     return this.authService.login(body.email, body.password);
//   }
// }

// import { Controller, Post, Body } from '@nestjs/common';
// import { AuthService } from './auth.service';
// import { RegisterDto } from './dto/register.dto';
// import { LoginDto } from './dto/login.dto';

// @Controller('auth')
// export class AuthController {
//   constructor(private readonly authService: AuthService) {}

//   @Post('register')
// async register(@Body() body: RegisterDto) {
//   const user = await this.authService.register(body.email, body.password);

//   // Exclude password from response
//   const { password, ...userWithoutPassword } = user.user;
//   return { message: 'User registered successfully', user: userWithoutPassword };
// }

//   @Post('login')
// async login(@Body() body: LoginDto) {
//   const { email, password } = body;
//   return this.authService.login(email, password);
// }
// }

// src/auth/auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const { email, password } = body;
    return this.authService.register(email, password);
  }

  @Post('login')
  async login(@Body() body: LoginDto) {
    const { email, password } = body;
    return this.authService.login(email, password);
  }
}

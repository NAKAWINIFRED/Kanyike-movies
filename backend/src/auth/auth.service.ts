// import {
//   Injectable,
//   UnauthorizedException,
//   ConflictException,
// } from '@nestjs/common';
// import { UsersService } from '../users/users.service';
// import * as bcrypt from 'bcrypt';
// import { JwtService } from '@nestjs/jwt';

// @Injectable()
// export class AuthService {
//   constructor(
//     private usersService: UsersService,
//     private jwtService: JwtService,
//   ) {}

//   async register(email: string, password: string) {
//     const existingUser = await this.usersService.findByEmail(email);

//     if (existingUser) {
//       throw new ConflictException('Email already exists');
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await this.usersService.create(email, hashedPassword);

//     return {
//       message: 'User registered successfully',
//       user,
//     };
//   }

//   async login(email: string, password: string) {
//     const user = await this.usersService.findByEmail(email);

//     if (!user) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     if (!isPasswordValid) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     const token = this.jwtService.sign({
//       sub: user.id,
//       email: user.email,
//     });

//     return {
//       access_token: token,
//     };
//   }
// }

// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { UsersService } from '../users/users.service';
// import * as bcrypt from 'bcryptjs';

// @Injectable()
// export class AuthService {
//   constructor(private readonly usersService: UsersService) {}

//   // Register a new user
//   async register(email: string, password: string) {
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await this.usersService.create(email, hashedPassword);
//     return { message: 'User registered successfully', user };
//   }

//   // Login existing user
//   async login(email: string, password: string) {
//     const user = await this.usersService.findByEmail(email);
//     if (!user) throw new UnauthorizedException('Invalid credentials');

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) throw new UnauthorizedException('Invalid credentials');

//     // For now, return a dummy token (replace with JWT later)
//     return { message: 'Login successful', userId: user.id, token: 'dummy-token' };
//   }
// }

// src/auth/auth.service.ts
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  async register(email: string, password: string) {
    // Check if email already exists
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) throw new BadRequestException('Email already registered');

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.usersService.create(email, hashedPassword);

    // Exclude password from response
    const { password: _, ...userWithoutPassword } = user;

    return { message: 'User registered successfully', user: userWithoutPassword };
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    // Sign JWT
    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload, { expiresIn: '1h' });

    return { message: 'Login successful', userId: user.id, token };
  }
}

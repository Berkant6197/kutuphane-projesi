import { Controller, Post, Body, Get, Param, Delete, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() createUserDto: CreateUserDto) {
    return this.usersService.register(createUserDto);
  }

  @Post('login')
  async login(@Body() body: any) {
    const user = await this.usersService.login(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Email veya şifre hatalı!');
    }
    return user;
  }

  @Get()
  findAll() { return this.usersService.findAll(); }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.usersService.remove(+id); }
}
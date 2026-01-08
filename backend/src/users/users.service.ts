import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // KAYIT OLMA
  async register(createUserDto: CreateUserDto) {
    const newUser = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(newUser);
  }

  // GİRİŞ YAPMA (Email ve Şifre Kontrolü)
  async login(email: string, pass: string) {
    const user = await this.usersRepository.findOne({ where: { email } });
    
    if (user && user.password === pass) {
      // Şifre doğruysa kullanıcıyı döndür
      return user; 
    }
    return null; // Yanlışsa null dön
  }

  findAll() { return this.usersRepository.find(); }
  findOne(id: number) { return this.usersRepository.findOneBy({ id }); }
  remove(id: number) { return this.usersRepository.delete(id); }
}
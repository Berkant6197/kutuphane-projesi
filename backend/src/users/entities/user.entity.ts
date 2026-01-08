import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) // Aynı mailden 2 tane olamaz
  email: string;

  @Column()
  password: string;

  @Column({ default: 'user' }) // Varsayılan rol 'user' olsun
  role: string; // 'admin' veya 'user' olacak
}
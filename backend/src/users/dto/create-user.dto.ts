export class CreateUserDto {
  email: string;
  password: string;
  role?: string; // İsteğe bağlı, göndermezse 'user' olur
}
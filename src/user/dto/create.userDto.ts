import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Length } from "class-validator"

export class CreateUserDto {
  @IsString({message: 'O nome deve ser do tipo de texto'}) 
  @IsNotEmpty({message: 'O nome não pode ser vazio'})
  @Length(3, 20, {message: 'O nome deve ter no minimo 3 caracteres'})     
  name: string

  @IsEmail({}, {message: 'Email inválido'})
  @IsNotEmpty({message: 'O email não pode ser vazio'})
  email: string

  @IsPhoneNumber('BR', {message: 'Número de telefone inválido'})
  @IsNotEmpty({message: 'O telefone não pode ser vazio'})
  telefone: string

  @IsNotEmpty({message: 'O CPF não pode ser vazio'})
  @IsString({message: 'O CPF deve ser do tipo de texto'})
  cpf: string

  @IsOptional()
  @IsString({message: 'O papel deve ser do tipo de texto'})
  role: string

  @IsString({message: 'A senha deve ser do tipo de texto'})
  @IsNotEmpty({message: 'A senha é obrigatória'})
  @Length(6, 20, {message: 'A senha deve ter no minimo 6 caracteres'})
  password: string
}
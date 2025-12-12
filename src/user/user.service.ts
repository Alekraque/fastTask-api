import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "./entities/user.entity";
import { CreateUserDto } from "./dto/create.userDto";
import { HashPassword } from "src/utils/hashPassword";
import { UpdateUserDto } from "./dto/update.userDto";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
    ) {}

    async createUser(CreateUserDto: CreateUserDto):Promise<UserEntity> {
        const existingUser = await this.userRepository.findOne({ 
            where: [
                { email: CreateUserDto.email },
                { cpf: CreateUserDto.cpf },
                { telefone: CreateUserDto.telefone }
            ]
        });
        if (existingUser) {
            let errorMessage = 'O usuario com os seguintes dados já está em uso.';
            if (existingUser.cpf === CreateUserDto.cpf) {
                errorMessage = 'O CPF escrito já está em uso.';
            } else if (existingUser.telefone === CreateUserDto.telefone) {
                errorMessage = 'O telefone escrito já está em uso.';
            } else if (existingUser.email === CreateUserDto.email) {
                errorMessage = 'O email escrito já está em uso.';
            }
            throw new ConflictException(errorMessage);
        }
        CreateUserDto.password = await HashPassword(CreateUserDto.password);
        return this.userRepository.save(CreateUserDto);
    }

    async findAllUsers(): Promise<UserEntity[]> {
        return this.userRepository.find();
    }

    async updateAllInfo(id: string, updateUserDto: UpdateUserDto ) {
        if(updateUserDto.password) updateUserDto.password = await HashPassword(updateUserDto.password)
        await this.userRepository.update(id, updateUserDto)
        return {
            message: "Usuário atualizado com sucesso!"
        }
    }
}
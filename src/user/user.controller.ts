import { Body, Controller, Get, Param, Post, Put } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create.userDto";
import { UserEntity } from "./entities/user.entity";
import { UpdateUserDto } from "./dto/update.userDto";

@Controller('/users')
export class UserController {
    constructor(
        private readonly userService: UserService,
    ) {}

    @Post('/create')
    create(@Body() createUserDto: CreateUserDto): Promise<UserEntity> {
        return this.userService.createUser(createUserDto)
    }

    @Get('/buscar-todos')
    findAll(): Promise<UserEntity[]> {
        return this.userService.findAllUsers();
    }

    @Put('/put/:id')
    update(
        @Param('id') id:string, 
        @Body() updateUserDto: UpdateUserDto) {
            return this.userService.updateAllInfo(id, updateUserDto)
        }
}
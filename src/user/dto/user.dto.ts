import { IsEmail, IsNotEmpty, MinLength } from "class-validator";


export class UserDto{


   @IsNotEmpty({message:'O e-mail não pode ser vazio.'})
   @IsEmail({},{message:'forneça um e-mail válido.'})
   email: string;


   @IsNotEmpty({message: 'A senha não pode ser vazia.'}) //Os @ são decoration específicos, pode-se procurar um para carcateres especiais
   @MinLength(8,{message: 'A senha deve ter no mínimo 8 caracteres.'})
   password: string;
}

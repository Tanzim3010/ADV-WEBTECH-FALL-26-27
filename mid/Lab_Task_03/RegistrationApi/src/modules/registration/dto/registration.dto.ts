import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, Matches, Max, Min, MinLength } from "class-validator";

export class CreateRegistrationDto{
    @IsString()
    @IsNotEmpty({message:"Mandatory field"})
    @MinLength(3,{message:"Minimum 3 character required"})
    name!:string;
    
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,{message:'Password must be match with the foramat'})
    password!:string;

    @IsNotEmpty({message:"Age is mandatory"})
    @Min(18,{message:"Age must be greater than or equal to 18"})
    @Max(60,{message:"Age must be less than or equal to 60"})
    age!:number;

    @IsNotEmpty()
    @Matches(/^01\d{9}$/,{message: 'Phone number must be a valid 11-digit number starting with 01',})
    phone!:string;

    @IsNotEmpty({message:"Role is mandatory"})
    @IsIn(['student', 'teacher'], {message:"Account type must be either 'student' or 'teacher'"})
    type!:string;

    @IsOptional()
    @IsString()
    @MinLength(10,{message:"Minimum 10 character required"})
    address?:string;

}

export class UpdateRegistrationDto {
  @IsString()
    @IsNotEmpty({message:"Mandatory field"})
    @MinLength(3,{message:"Minimum 3 character required"})
    fullName!:string;
    
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,{message:'Password must be match with the foramat'})
    password!:string;

    @IsNotEmpty({message:"Age is mandatory"})
    @Min(18,{message:"Age must be greater than or equal to 18"})
    @Max(60,{message:"Age must be less than or equal to 60"})
    age!:number;

    @IsNotEmpty()
    @Matches(/^01\d{9}$/,{message: 'Phone number must be a valid 11-digit number starting with 01',})
    phone!:string;

    @IsNotEmpty({message:"Role is mandatory"})
    @IsIn(['student', 'teacher'], {message:"Account type must be either 'student' or 'teacher'"})
    type!:string;

    @IsOptional()
    @IsString()
    @MinLength(10,{message:"Minimum 10 character required"})
    address?:string;
}
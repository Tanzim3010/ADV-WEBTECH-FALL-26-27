import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Registration } from "./entities/registration.entity";
import { CreateRegistrationDto, UpdateRegistrationDto } from "./dto/registration.dto";



@Injectable()
export class RegistrationService {
constructor(
  @InjectRepository(Registration) private readonly registrationRepository: Repository<Registration>,
) {}

async getRegistrations() {
try {
        const registrations = await this.registrationRepository.find();
        return registrations;
    }
    catch (error) {
        console.error("Error fetching registrations:", error);
        throw error;
}
}

async getRegistrationById(id: string) {
  try {
    const registration = await this.registrationRepository.findOne({ where: { id } });
    
    if (!registration) {
      throw new NotFoundException(`Registration not found`);
    }
    
    return registration;
  } catch (error) {
    throw error;
  }
}

async createRegistration(dto: CreateRegistrationDto) {
try{
  const response = await this.registrationRepository.create(dto as any);
  return await this.registrationRepository.save(response);
}
catch (error) {
  throw error;
}}

async updateRegistration(id: string, dto: UpdateRegistrationDto) {
  try{
    console.log("id",id);
    if (!id) {
      throw new NotFoundException("Registration with ID not found");
    }
    const registration = await this.registrationRepository.findOne({ where: { id:id } });
    if (!registration) {
      throw new NotFoundException("Registration with ID not found");
    }
    Object.assign(registration, dto);
    const {id: uid, ...rest}=registration;
    return await this.registrationRepository.update({id:id}, rest);
  } 
  catch(error){
    throw error;
  }
}

async deleteRegistration(id: string) {
  try{
  const registration = await this.registrationRepository.findOne({ where: { id:id } });
if (!registration) {
  throw new NotFoundException("Registration with ID not found");  
}
return await this.registrationRepository.delete({id:id});
  }
  catch(error){
    throw error;
  }
}}
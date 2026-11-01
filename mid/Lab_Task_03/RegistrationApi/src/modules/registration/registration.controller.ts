import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ValidationPipe,
} from "@nestjs/common";
import { CreateRegistrationDto } from "./dto/registration.dto";
import { RegistrationService } from "./registration.service";

@Controller("registrations")
export class RegistrationController {
  constructor(private readonly registrationService: RegistrationService) {}

  @Get()
  async getRegistrations() {
    return await this.registrationService.getRegistrations();
  }

  @Get(":id")
  async getRegistrationById(@Param("id") id: string) {
    return await this.registrationService.getRegistrationById(id);
  }

  
  @Post()
  async createRegistration(@Body(ValidationPipe) dto: CreateRegistrationDto) {
    return await this.registrationService.createRegistration(dto);
  }

  @Patch(":id")
  async updateRegistration(@Param("id") id: string, @Body() dto: CreateRegistrationDto) {
    return await this.registrationService.updateRegistration(id, dto as any);
  }

  @Delete(":id")
  async deleteRegistration(@Param("id") id: string) {
    return await this.registrationService.deleteRegistration(id);
  }
}

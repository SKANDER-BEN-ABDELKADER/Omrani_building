import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { EmployeesService } from './employees.service';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  findAll(@Query('unpaid') unpaid?: string) {
    return this.employeesService.findAll(unpaid === 'true');
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeesService.findOne(id);
  }

  @Post()
  create(@Body() dto: any) {
    return this.employeesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.employeesService.update(id, dto);
  }

  @Post(':id/pointage')
  pointage(@Param('id') id: string, @Body() body: { present: boolean }) {
    return this.employeesService.pointage(id, body.present);
  }

  @Post(':id/pay')
  pay(@Param('id') id: string, @Body() body: { amount: string; notes?: string }) {
    return this.employeesService.pay(id, body.amount, body.notes);
  }

  @Post(':id/advance')
  advance(@Param('id') id: string, @Body() body: { amount: string; notes?: string }) {
    return this.employeesService.advance(id, body.amount, body.notes);
  }
}



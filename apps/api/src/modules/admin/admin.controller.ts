import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // Positions
  @Get('positions') listPositions() { return this.adminService.listPositions(); }
  @Post('positions') createPosition(@Body() dto: any) { return this.adminService.createPosition(dto); }
  @Patch('positions/:id') updatePosition(@Param('id') id: string, @Body() dto: any) { return this.adminService.updatePosition(id, dto); }
  @Delete('positions/:id') deletePosition(@Param('id') id: string) { return this.adminService.deletePosition(id); }

  // Client Types
  @Get('client-types') listClientTypes() { return this.adminService.listClientTypes(); }
  @Post('client-types') createClientType(@Body() dto: any) { return this.adminService.createClientType(dto); }
  @Patch('client-types/:id') updateClientType(@Param('id') id: string, @Body() dto: any) { return this.adminService.updateClientType(id, dto); }
  @Delete('client-types/:id') deleteClientType(@Param('id') id: string) { return this.adminService.deleteClientType(id); }

  // Work Types
  @Get('work-types') listWorkTypes() { return this.adminService.listWorkTypes(); }
  @Post('work-types') createWorkType(@Body() dto: any) { return this.adminService.createWorkType(dto); }
  @Patch('work-types/:id') updateWorkType(@Param('id') id: string, @Body() dto: any) { return this.adminService.updateWorkType(id, dto); }
  @Delete('work-types/:id') deleteWorkType(@Param('id') id: string) { return this.adminService.deleteWorkType(id); }
}



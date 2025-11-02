import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { FinanceService } from './finance.service';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('balance')
  balance(@Query('register') register: 'GENERALE' | 'TRAVAUX') {
    return this.financeService.getBalance(register);
  }

  @Get('history')
  history(@Query('register') register: 'GENERALE' | 'TRAVAUX') {
    return this.financeService.getHistory(register);
  }

  @Post('withdraw')
  withdraw(
    @Body() body: { register: 'GENERALE' | 'TRAVAUX'; amount: string; source: string; notes?: string }
  ) {
    return this.financeService.withdraw(body);
  }

  @Post('allocate')
  allocate(
    @Body() body: { register: 'GENERALE' | 'TRAVAUX'; amount: string; recipient: string; notes?: string }
  ) {
    return this.financeService.allocate(body);
  }
}



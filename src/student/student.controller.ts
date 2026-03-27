import { Controller, Get } from '@nestjs/common';

@Controller('students')
export class StudentController {
  @Get('health')
  health() {
    return {
      module: 'student',
      status: 'ok',
    };
  }
}

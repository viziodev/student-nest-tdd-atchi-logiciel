import { Module } from '@nestjs/common';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';
import { InMemoryStudentRepository } from './repositories/in-memory-student.repository/in-memory-student.repository';
import { STUDENT_REPOSITORY } from './constants/student.tokens';

@Module({
  controllers: [StudentController],
  providers: [
    StudentService,
    InMemoryStudentRepository,
    {
      provide: STUDENT_REPOSITORY,
      useExisting: InMemoryStudentRepository,
    },
  ]})
export class StudentModule {}

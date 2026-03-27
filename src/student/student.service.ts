import { Inject, Injectable } from '@nestjs/common';
import { STUDENT_REPOSITORY } from './constants/student.tokens';
import { StudentRepositoryInterface } from './repositories/student-repository.interface/student-repository.interface.interface';

@Injectable()
export class StudentService {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: StudentRepositoryInterface,
  ) {}
}

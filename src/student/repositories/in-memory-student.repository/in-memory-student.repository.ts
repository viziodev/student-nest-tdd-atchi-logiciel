import { Injectable, NotFoundException } from '@nestjs/common';

import { Student } from '../../entities/student.entity';
import { StudentRepositoryInterface } from '../student-repository.interface/student-repository.interface.interface';

@Injectable()
export class InMemoryStudentRepository implements StudentRepositoryInterface {
  private students: Student[] = [];

  async findAll(): Promise<Student[]> {
    return [...this.students];
  }

  async findById(id: string): Promise<Student | null> {
    return this.students.find((student) => student.id === id) ?? null;
  }

  async findByEmail(email: string): Promise<Student | null> {
    return this.students.find((student) => student.email === email) ?? null;
  }

  async findByMatricule(matricule: string): Promise<Student | null> {
    return (
      this.students.find((student) => student.matricule === matricule) ?? null
    );
  }

  async create(student: Student): Promise<Student> {
    this.students.push(student);
    return student;
  }

  async update(id: string, payload: Partial<Student>): Promise<Student> {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      throw new NotFoundException('Student not found');
    }

    this.students[index] = {
      ...this.students[index],
      ...payload,
    };

    return this.students[index];
  }

  async remove(id: string): Promise<void> {
    this.students = this.students.filter((student) => student.id !== id);
  }

  async clear(): Promise<void> {
    this.students = [];
  }
}

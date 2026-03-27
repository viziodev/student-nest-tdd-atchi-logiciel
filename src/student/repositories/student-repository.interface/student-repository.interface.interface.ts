import { Student } from "src/student/entities/student.entity";

export interface StudentRepositoryInterface {
  findAll(): Promise<Student[]>;
  findById(id: string): Promise<Student | null>;
  findByEmail(email: string): Promise<Student | null>;
  findByMatricule(matricule: string): Promise<Student | null>;
  create(student: Student): Promise<Student>;
  update(id: string, payload: Partial<Student>): Promise<Student>;
  remove(id: string): Promise<void>;
  clear(): Promise<void>;
}

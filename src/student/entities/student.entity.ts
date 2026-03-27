export type StudentStatus = 'ACTIVE' | 'INACTIVE';

export class Student {
  id!: string;
  firstName!: string;
  lastName!: string;
  email!: string;
  matricule!: string;
  dateOfBirth!: string;
  status!: StudentStatus;
  createdAt!: string;
}

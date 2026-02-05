export interface Application {
  id: string;
  vacancyId: string;
  userId: number;
  fullName: string;
  phone: string;
  email: string;
  experience: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  appliedAt: Date;
  updatedAt: Date;
}


export interface CreateApplicationDTO {
  vacancyId: string;
  fullName: string;
  phone: string;
  email: string;
  experience: string;
}

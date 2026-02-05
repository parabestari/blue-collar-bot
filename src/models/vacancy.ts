export interface Vacancy {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  requirements: string[];
  description: string;
  postedDate: Date;
  expiryDate: Date;
  isActive: boolean;
}


export interface CreateVacancyDTO {
  title: string;
  company: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  requirements: string[];
  description: string;
  expiryDate: Date;
}

import { Vacancy, CreateVacancyDTO } from '../models/vacancy';


// Mock data - dalam implementasi nyata, ini akan diganti dengan database
const mockVacancies: Vacancy[] = [
  {
    id: '1',
    title: 'Operator Produksi',
    company: 'PT. Manufaktur Indonesia',
    location: 'Jakarta Utara',
    salary: { min: 4500000, max: 5500000, currency: 'IDR' },
    requirements: [
      'Pendidikan minimal SMA/SMK',
      'Berpengalaman di bidang produksi',
      'Bekerja dalam shift'
    ],
    description: 'Mengoperasikan mesin produksi dan memastikan kualitas produk.',
    postedDate: new Date('2024-01-15'),
    expiryDate: new Date('2024-02-15'),
    isActive: true,
  },
  {
    id: '2',
    title: 'Helper Gudang',
    company: 'PT. Logistik Jaya',
    location: 'Bekasi',
    salary: { min: 3800000, max: 4200000, currency: 'IDR' },
    requirements: [
      'Pendidikan minimal SMP',
      'Sehat jasmani dan rohani',
      'Bisa mengangkat beban 20kg'
    ],
    description: 'Membantu proses loading dan unloading barang di gudang.',
    postedDate: new Date('2024-01-20'),
    expiryDate: new Date('2024-02-20'),
    isActive: true,
  },
];


export class VacancyService {
  private vacancies: Vacancy[] = mockVacancies;


  getAllVacancies(): Vacancy[] {
    return this.vacancies.filter(v => v.isActive);
  }


  getVacancyById(id: string): Vacancy | undefined {
    return this.vacancies.find(v => v.id === id && v.isActive);
  }


  createVacancy(data: CreateVacancyDTO): Vacancy {
    const newVacancy: Vacancy = {
      id: Date.now().toString(),
      ...data,
      postedDate: new Date(),
      isActive: true,
    };
    
    this.vacancies.push(newVacancy);
    return newVacancy;
  }
}

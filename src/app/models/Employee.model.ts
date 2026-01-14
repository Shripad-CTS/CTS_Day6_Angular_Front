export class Employee{
  constructor(
    public id:string,
    public name:string,
    public jobTitle:string,
    public department:string,
    public role:string,
    public salary:number,
    public gender:string,
    public email:string,
    public address:string,
    public mobileNo:string
  ){}

}
export interface EmployeePage {
  content: Employee[];
  totalPages: number;
  totalElements: number;
  number: number;
}
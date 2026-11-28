import {Entity,Column,PrimaryGeneratedColumn,ManyToOne,JoinColumn,CreateDateColumn} from 'typeorm';
@Entity('customers')
export class Customer {
 @PrimaryGeneratedColumn() customerId: number;
 @Column() firstName: string;
 @Column() lastName: string;
 @Column({unique:true}) email: string;
 @Column() phoneNumber: string;
 @Column({select:false}) passwordHash: string;
}
@Entity('employees')
export class Employee {
 @PrimaryGeneratedColumn() employeeId: number;
 @Column() firstName: string;
 @Column() lastName: string;
 @Column({unique:true}) email: string;
 @Column() role: string;
 @Column({select:false}) passwordHash: string;
}
@Entity('categories')
export class IssueCategory {
 @PrimaryGeneratedColumn() categoryId: number;
 @Column() categoryName: string;
 @Column() description: string;
}
@Entity('tickets')
export class ServiceTicket {
 @PrimaryGeneratedColumn() ticketId: number;
 @Column() customerId: number;
 @Column() categoryId: number;
 @Column({nullable:true}) employeeId: number;
 @Column() issueDescription: string;
 @Column({default:'Pending'}) status: string;
 @CreateDateColumn() dateReported: Date;
 @ManyToOne(()=>Customer,{nullable:false,onDelete:'RESTRICT'}) @JoinColumn({name:'customerId'}) customer: Customer;
 @ManyToOne(()=>IssueCategory,{nullable:false,onDelete:'RESTRICT'}) @JoinColumn({name:'categoryId'}) category: IssueCategory;
 @ManyToOne(()=>Employee,{nullable:true,onDelete:'RESTRICT'}) @JoinColumn({name:'employeeId'}) employee: Employee;
}
@Entity('notifications')
export class Notification {
 @PrimaryGeneratedColumn() notificationId: number;
 @Column() ticketId: number;
 @Column() notificationType: string;
 @Column() message: string;
 @CreateDateColumn() sentDate: Date;
 @ManyToOne(()=>ServiceTicket,{nullable:false,onDelete:'RESTRICT'}) @JoinColumn({name:'ticketId'}) ticket: ServiceTicket;
}

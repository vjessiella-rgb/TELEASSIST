import {IsString,IsNotEmpty,IsEmail,IsInt,Min,IsOptional,IsIn,MinLength,MaxLength} from 'class-validator';
export class CustomerDto {
 @IsString() @IsNotEmpty() @MaxLength(255) firstName: string;
 @IsString() @IsNotEmpty() @MaxLength(255) lastName: string;
 @IsEmail() @MaxLength(255) email: string;
 @IsString() @IsNotEmpty() @MaxLength(255) phoneNumber: string;
 @IsString() @MinLength(8) @MaxLength(72) password: string;
}
export class EmployeeDto {
 @IsString() @IsNotEmpty() @MaxLength(255) firstName: string;
 @IsString() @IsNotEmpty() @MaxLength(255) lastName: string;
 @IsEmail() @MaxLength(255) email: string;
 @IsIn(["admin", "csr", "technician"]) role: string;
 @IsString() @MinLength(8) @MaxLength(72) password: string;
}
export class IssueCategoryDto {
 @IsString() @IsNotEmpty() @MaxLength(255) categoryName: string;
 @IsString() @IsNotEmpty() @MaxLength(255) description: string;
}
export class ServiceTicketDto {
 @IsInt() @Min(1) customerId: number;
 @IsInt() @Min(1) categoryId: number;
 @IsOptional() @IsInt() @Min(1) employeeId: number;
 @IsString() @IsNotEmpty() @MaxLength(255) issueDescription: string;
 @IsOptional() @IsIn(["Pending", "In Progress", "Resolved"]) status: string;
}
export class NotificationDto {
 @IsInt() @Min(1) ticketId: number;
 @IsIn(["SMS", "Email"]) notificationType: string;
 @IsString() @IsNotEmpty() @MaxLength(255) message: string;
}
export class LoginDto { @IsEmail() email:string; @IsString() @MinLength(1) password:string; }
export class AssignDto { @IsInt() @Min(1) employeeId:number; }
export class StatusDto { @IsIn(['Pending','In Progress','Resolved']) status:string; }

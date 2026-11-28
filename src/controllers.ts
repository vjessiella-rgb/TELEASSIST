import {Controller,Get,Post,Put,Patch,Delete,Body,Param,ParseIntPipe,Req,UseGuards} from '@nestjs/common'; import {JwtGuard} from './auth'; import {ResourceService} from './resource.service'; import * as D from './dtos';
@Controller('customers') @UseGuards(JwtGuard) export class CustomerController { constructor(private service:ResourceService){}
 @Get() list(@Req() r:any){return this.service.list('customers',r.user);}
 @Get(':id') get(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.get('customers',id,r.user);}
 @Post() create(@Body() d:D.CustomerDto,@Req() r:any){return this.service.create('customers',d,r.user);}
 @Put(':id') update(@Param('id',ParseIntPipe) id:number,@Body() d:D.CustomerDto,@Req() r:any){return this.service.update('customers',id,d,r.user);}
 @Delete(':id') remove(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.remove('customers',id,r.user);}
}
@Controller('employees') @UseGuards(JwtGuard) export class EmployeeController { constructor(private service:ResourceService){}
 @Get() list(@Req() r:any){return this.service.list('employees',r.user);}
 @Get(':id') get(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.get('employees',id,r.user);}
 @Post() create(@Body() d:D.EmployeeDto,@Req() r:any){return this.service.create('employees',d,r.user);}
 @Put(':id') update(@Param('id',ParseIntPipe) id:number,@Body() d:D.EmployeeDto,@Req() r:any){return this.service.update('employees',id,d,r.user);}
 @Delete(':id') remove(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.remove('employees',id,r.user);}
}
@Controller('categories') @UseGuards(JwtGuard) export class IssueCategoryController { constructor(private service:ResourceService){}
 @Get() list(@Req() r:any){return this.service.list('categories',r.user);}
 @Get(':id') get(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.get('categories',id,r.user);}
 @Post() create(@Body() d:D.IssueCategoryDto,@Req() r:any){return this.service.create('categories',d,r.user);}
 @Put(':id') update(@Param('id',ParseIntPipe) id:number,@Body() d:D.IssueCategoryDto,@Req() r:any){return this.service.update('categories',id,d,r.user);}
 @Delete(':id') remove(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.remove('categories',id,r.user);}
}
@Controller('tickets') @UseGuards(JwtGuard) export class ServiceTicketController { constructor(private service:ResourceService){}
 @Get() list(@Req() r:any){return this.service.list('tickets',r.user);}
 @Get(':id') get(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.get('tickets',id,r.user);}
 @Post() create(@Body() d:D.ServiceTicketDto,@Req() r:any){return this.service.create('tickets',d,r.user);}
 @Put(':id') update(@Param('id',ParseIntPipe) id:number,@Body() d:D.ServiceTicketDto,@Req() r:any){return this.service.update('tickets',id,d,r.user);}
 @Delete(':id') remove(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.remove('tickets',id,r.user);}
 @Patch(':id/assign') assign(@Param('id',ParseIntPipe) id:number,@Body() d:D.AssignDto,@Req() r:any){return this.service.update('tickets',id,d,r.user);}
 @Patch(':id/status') status(@Param('id',ParseIntPipe) id:number,@Body() d:D.StatusDto,@Req() r:any){return this.service.status(id,d.status,r.user);}
}
@Controller('notifications') @UseGuards(JwtGuard) export class NotificationController { constructor(private service:ResourceService){}
 @Get() list(@Req() r:any){return this.service.list('notifications',r.user);}
 @Get(':id') get(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.get('notifications',id,r.user);}
 @Post() create(@Body() d:D.NotificationDto,@Req() r:any){return this.service.create('notifications',d,r.user);}
 @Put(':id') update(@Param('id',ParseIntPipe) id:number,@Body() d:D.NotificationDto,@Req() r:any){return this.service.update('notifications',id,d,r.user);}
 @Delete(':id') remove(@Param('id',ParseIntPipe) id:number,@Req() r:any){return this.service.remove('notifications',id,r.user);}
}

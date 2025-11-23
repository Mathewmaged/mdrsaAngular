export class UserAttendanceModel {
    userName : string | undefined;
    password : string | undefined;
    roleId : any;
    branchId: any;
    branchName: string | undefined;
    roleName: string | undefined;
    userId: any;
    active:any;
    attendNotes:any;
    attendOrDeparture:any;
    lastAttend:Date = new Date();
    lastDeparture:Date = new Date();
    attendStatus:any;
    departureStatus:any;
    userAttendId:any;
    attendances:any[] = [];
}

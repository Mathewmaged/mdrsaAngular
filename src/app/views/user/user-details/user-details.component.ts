import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthorizeService } from 'src/Services/authorize.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss'
})
export class UserDetailsComponent {

 user:any;
  constructor(private authorizeService: AuthorizeService, 
    private route: ActivatedRoute,) { }
  ngOnInit() {
  this.authorizeService.getUserDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{console.log(res);
   this.user = res
  })
  }
}

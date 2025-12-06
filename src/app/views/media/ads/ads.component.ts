import { Component } from '@angular/core';
import { AdsModel } from '../../../../../src/Models/ads-model';
import { Router } from '@angular/router';
import { AdsService } from '../../../../../src/Services/ads.service';
import { Image_URL } from '../../../../environments/environment';



@Component({
  selector: 'app-ads',
  templateUrl: './ads.component.html',
  styleUrl: './ads.component.scss'
})
export class AdsComponent {
adsList: AdsModel[] = [];
imageUrl = Image_URL;
  constructor(
    private adsService: AdsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAds();
  }

  loadAds() {
    this.adsService.getAllAdds().subscribe({
      next: (data) => this.adsList = data,
      error: (err) => console.error(err)
    });
  }

  goToAdd() {
    this.router.navigate(['/media/AddAds']);
  }
  editAd(id: number) {
  this.router.navigate(['/media/EditAds', id]);
}
}

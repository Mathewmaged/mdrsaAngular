import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Image_URL } from '../../../../environments/environment';
import { AdsService } from '../../../../Services/ads.service';
import { AdsModel } from '../../../../Models/ads-model';

@Component({
  selector: 'app-promo-popup',
  templateUrl: './promo-popup.component.html',
  styleUrl: './promo-popup.component.scss'
})
export class PromoPopupComponent {
  constructor(
    private adsService: AdsService,
  ) { }
  imageUrl = Image_URL;
  adsList: AdsModel[] = [];
  currentIndex = 0;
  show = true;
  interval: any;

  ngOnInit() {
    this.loadAds();
    this.interval = setInterval(() => this.nextSlide(), 5000);
  }

  loadAds() {
    this.adsService.getAllAdds().subscribe({
      next: (data) => this.adsList = data,
      error: (err) => console.error(err)
    });
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.adsList.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.adsList.length) % this.adsList.length;
  }

  goToSlide(i: number) {
    this.currentIndex = i;
  }

  download() {
    const file = this.adsList[this.currentIndex]?.attachment;
    if (file) window.open(this.imageUrl + file, '_blank');
  }

  closePopup() {
    this.show = false;
    clearInterval(this.interval);
  }

}
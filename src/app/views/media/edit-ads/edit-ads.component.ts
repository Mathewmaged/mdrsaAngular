import { Component } from '@angular/core';
import { AdsModel } from '../../../../Models/ads-model';
import { AdsService } from '../../../../Services/ads.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Image_URL } from '../../../../environments/environment';
@Component({
  selector: 'app-edit-ads',
  templateUrl: './edit-ads.component.html',
  styleUrl: './edit-ads.component.scss'
})
export class EditAdsComponent {
  ad!: AdsModel;
  customStylesValidated = false;
  photoFile: File | null = null;
  attachmentFile: File | null = null;
  imageUrl = Image_URL;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adsService: AdsService 
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.adsService.getAdById(id).subscribe({
      next: res =>{
        this.ad = res;
      this.ad.startDate = res.startDate.split('T')[0];
      this.ad.endDate = res.endDate.split('T')[0];},
      error: err => console.error(err)
    });
  }

  onPhotoSelected(event: any) {
    this.photoFile = event.target.files[0];
  }

  onAttachmentSelected(event: any) {
    this.attachmentFile = event.target.files[0];
  }

  update(form: any) {
    if (form.invalid) return;

    const fd = new FormData();

    fd.append('Title', form.value.title);
    fd.append('Description', form.value.description);
    fd.append('StartDate', form.value.startDate);
    fd.append('EndDate', form.value.endDate);
    fd.append('SortIndex', form.value.sortIndex);

    if (this.photoFile) fd.append('Photo', this.photoFile);
    if (this.attachmentFile) fd.append('Attachment', this.attachmentFile);

    this.adsService.updateAd(this.ad.id, fd).subscribe({
      next: () => this.router.navigate(['/media/Ads']),
      // error: err => console.error(err)
    });
  }
}

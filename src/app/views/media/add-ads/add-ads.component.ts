import { Component } from '@angular/core';
import { AdsService } from '../../../../Services/ads.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-ads',
  templateUrl: './add-ads.component.html',
  styleUrls: ['./add-ads.component.scss'] 
})
export class AddAdsComponent {
   photoFile: File | null = null;
  attachmentFile: File | null = null;
  customStylesValidated = false;
  constructor(
    private adsService: AdsService,
    private router: Router
  ) {}

  onPhotoSelected(event: any) {
    this.photoFile = event.target.files[0];
  }

  onAttachmentSelected(event: any) {
    this.attachmentFile = event.target.files[0];
  }

  submit(form: any) {
    this.customStylesValidated = true;
    console.log(form);
    
    console.log(form.invalid);
    
    if (form.invalid) return;

    const fd = new FormData();
    fd.append('Title', form.value.title);
    fd.append('Description', form.value.description);
    fd.append('StartDate', form.value.startDate);
    fd.append('EndDate', form.value.endDate);
    fd.append('SortIndex', form.value.sortIndex);

    if (this.photoFile) fd.append('Photo', this.photoFile);
    if (this.attachmentFile) fd.append('Attachment', this.attachmentFile);

    this.adsService.addAd(fd).subscribe({
      next: () => this.router.navigate(['/media/Ads']),
      error: err => console.log(err)
    });
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  socialLinks = [
    { name: 'GitHub', url: 'https://github.com/NeXTendo', icon: '💻' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pumulo-mubiana-461480365/', icon: '💼' },
    { name: 'Whatsapp', url: 'https://wa.me/260975271902', icon: '📱' },
    { name: 'Email', url: 'mailto:pumulomamubiana@gmail.com', icon: '📧' }
  ];

  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      this.submitted = true;
      console.log('Form submitted:', this.formData);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        this.formData = {
          name: '',
          email: '',
          subject: '',
          message: ''
        };
        this.submitted = false;
      }, 3000);
    }
  }
}

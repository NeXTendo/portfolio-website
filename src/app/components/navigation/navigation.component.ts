import { Component, Input, HostListener } from '@angular/core';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent {
  @Input() isScrolled = false;
  isMobileMenuOpen = false;

  navItems = [
    { label: 'Home', anchor: 'hero' },
    { label: 'About', anchor: 'about' },
    { label: 'Projects', anchor: 'projects' },
    { label: 'Skills', anchor: 'skills' },
    { label: 'Contact', anchor: 'contact' }
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollToSection(anchor: string) {
    const element = document.getElementById(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.isMobileMenuOpen = false;
    }
  }

  @HostListener('window:resize', [])
  onResize() {
    if (window.innerWidth > 768) {
      this.isMobileMenuOpen = false;
    }
  }
}

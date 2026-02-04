import { Component } from '@angular/core';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, payment processing, and analytics dashboard.',
      tags: ['Angular', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with drag-and-drop interface, real-time updates, and team communication features.',
      tags: ['React', 'Firebase', 'Material UI', 'WebSocket'],
      link: '#'
    },
    {
      title: 'Portfolio Website Builder',
      description: 'SaaS platform enabling users to create and customize professional portfolio websites without coding knowledge.',
      tags: ['Vue.js', 'Express', 'PostgreSQL', 'AWS'],
      link: '#'
    },
    {
      title: 'AI Content Generator',
      description: 'Machine learning powered tool that generates marketing copy, blog posts, and social media content.',
      tags: ['Python', 'TensorFlow', 'FastAPI', 'Redis'],
      link: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather tracking application with interactive maps, forecasts, and historical data visualization.',
      tags: ['Angular', 'Chart.js', 'OpenWeather API', 'Leaflet'],
      link: '#'
    },
    {
      title: 'Social Media Analytics',
      description: 'Comprehensive analytics platform for tracking social media performance across multiple channels.',
      tags: ['React', 'D3.js', 'Node.js', 'GraphQL'],
      link: '#'
    }
  ];

  selectedProject: Project | null = null;

  selectProject(project: Project) {
    this.selectedProject = project;
  }

  closeModal() {
    this.selectedProject = null;
  }
}

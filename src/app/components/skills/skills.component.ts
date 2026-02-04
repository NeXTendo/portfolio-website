import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular', level: 33, icon: '⚡' },
        { name: 'React', level: 35, icon: '⚛️' },
        { name: 'TypeScript', level: 40, icon: '📘' },
        { name: 'CSS/SASS', level: 30, icon: '🎨' },
        { name: 'Vue.js', level: 30, icon: '💚' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 30, icon: '🟢' },
        { name: 'Python', level: 20, icon: '🐍' },
        { name: 'Express', level: 0, icon: '🚂' },
        { name: 'MongoDB', level: 40, icon: '🍃' },
        { name: 'PostgreSQL', level: 60, icon: '🐘' }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 40, icon: '🔧' },
        { name: 'Docker', level: 25, icon: '🐳' },
        { name: 'AWS', level: 10, icon: '☁️' },
        { name: 'CI/CD', level: 10, icon: '🔄' },
        { name: 'Agile', level: 10, icon: '📊' }
      ]
    }
  ];
}

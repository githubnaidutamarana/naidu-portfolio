import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { EducationSection } from './sections/education/education';
import { ExperienceSection } from './sections/experience/experience';
import { FeaturedProjects } from './sections/featured-projects/featured-projects';
import { HealthcareExperience } from './sections/healthcare-experience/healthcare-experience';
import { Hero } from './sections/hero/hero';
import { Skills } from './sections/skills/skills';
import { TechMarquee } from './sections/tech-marquee/tech-marquee';
import { TechnicalExpertise } from './sections/technical-expertise/technical-expertise';

@Component({
  selector: 'app-home',
  imports: [
    Hero, TechMarquee, About, Skills, ExperienceSection, FeaturedProjects,
    TechnicalExpertise, HealthcareExperience, EducationSection, Contact,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-tech-marquee />
    <app-about />
    <app-skills />
    <app-experience />
    <app-featured-projects />
    <app-technical-expertise />
    <app-healthcare-experience />
    <app-education />
    <app-contact />
  `,
})
export class Home {}

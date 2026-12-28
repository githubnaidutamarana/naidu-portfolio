import {
  Certification,
  CodeSample,
  EducationItem,
  ExperienceItem,
  Expertise,
  HealthcareArea,
  NavLink,
  Profile,
  SkillGroup,
} from '../models/portfolio.models';

export const PROFILE: Profile = {
  name: 'Naidu Tamarana',
  initials: 'NT',
  role: 'Full Stack Developer',
  headline:
    'I build healthcare web applications end to end — Angular and AngularJS front ends, and the REST APIs behind them in ASP.NET Core.',
  location: 'Hyderabad, India',
  experience: '2+ years',
  company: 'EHNOTE Softlabs',
  email: 'naidutamarana465@gmail.com',
  phone: '+91 79936 76751',
  photo: 'images/profile.png',
  /** PDF in `public/` — the download buttons in the hero and contact section use it. */
  resumeUrl: 'Naidu_Tamarana_Resume.pdf',
  about: [
    "I'm a Full Stack Developer based in Hyderabad with 2+ years of experience building healthcare products at EHNOTE Softlabs: an ophthalmology product with EHR, EMR, ASC, Biller and CRM modules, and patient engagement applications built with Angular and ASP.NET Core.",
    'I work across the full stack of a feature: I build REST APIs with ASP.NET Core Web API in C# for data integration, connect them to AngularJS and Angular front ends, and turn Figma designs into responsive screens with reusable components, data binding and the dynamic forms clinical workflows depend on. I also know the fundamentals of SQL.',
    "I've also migrated legacy AngularJS features to Angular, integrated third-party healthcare APIs and supported production releases — so I care about code that stays maintainable after it ships.",
  ],
};

export const NAV_LINKS: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'healthcare', label: 'Healthcare' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'code',
    skills: ['Angular', 'AngularJS', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'API & Backend',
    icon: 'server',
    skills: ['ASP.NET Core Web API', 'C# / .NET', 'REST APIs', 'Data integration', 'API integration', 'HTTP requests', 'SQL fundamentals'],
  },
  {
    title: 'UI Engineering',
    icon: 'layers',
    skills: ['Data binding', 'Reusable components', 'Dynamic forms', 'Responsive UI', 'Figma-to-UI', 'AngularJS → Angular migration'],
  },
  {
    title: 'Tools & Quality',
    icon: 'git',
    skills: ['Git', 'VS Code', 'Visual Studio', 'Unit testing', 'Debugging'],
  },
];

export const EXPERTISE: Expertise[] = [
  {
    title: 'Angular & AngularJS',
    icon: 'code',
    description: 'Feature development in AngularJS and Angular, including moving legacy AngularJS features to Angular.',
    points: ['AngularJS feature development', 'Angular with TypeScript', 'AngularJS → Angular migration'],
  },
  {
    title: 'API integration & HTTP',
    icon: 'plug',
    description: 'Connecting screens to REST endpoints and turning responses into dependable UI state.',
    points: ['REST API communication', 'HTTP requests for CRUD operations', 'Third-party healthcare APIs'],
  },
  {
    title: 'ASP.NET Core Web API',
    icon: 'server',
    description: 'Building the REST APIs behind a feature in C#, so the data contract and the UI line up.',
    points: ['REST API development in C#', 'Data integration with AngularJS and Angular', 'Debugging across UI and API'],
  },
  {
    title: 'Data binding & dynamic forms',
    icon: 'form',
    description: 'Clinical forms where fields, sections and validation respond to the data behind them.',
    points: ['Two-way data binding', 'Dynamic, data-driven forms', 'Multi-step workflows'],
  },
  {
    title: 'Reusable components',
    icon: 'layers',
    description: 'Modular components built once and shared across modules, following Angular best practices.',
    points: ['Custom dropdowns', 'Date picker', 'Shared UI components'],
  },
  {
    title: 'Responsive, Figma-to-UI',
    icon: 'layout',
    description: 'Accurate implementation of designs that hold up on desktop, tablet and mobile.',
    points: ['Figma-to-UI development', 'Responsive layouts', 'UI modernization of legacy screens'],
  },
];

/** Technologies for the scrolling ribbon under the hero. */
export const TECH_STACK: string[] = [
  'Angular', 'AngularJS', 'TypeScript', 'JavaScript', 'ASP.NET Core Web API', 'C#', '.NET', 'REST APIs', 'SQL',
  'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'Tailwind CSS', 'Git', 'Visual Studio', 'VS Code', 'Figma',
];

/** Both ends of one request: the API serves exactly the endpoints the AngularJS service calls. */
export const CODE_SAMPLES: CodeSample[] = [
  {
    label: 'ASP.NET Core API',
    file: 'VisitsController.cs',
    lang: 'cs',
    code: `// VisitsController.cs — ASP.NET Core Web API
[ApiController]
[Route("api")]
public class VisitsController : ControllerBase
{
    private readonly IVisitService _visits;

    public VisitsController(IVisitService visits) => _visits = visits;

    [HttpGet("patients/{id:int}/visits")]
    public async Task<ActionResult<List<VisitDto>>> GetVisits(int id)
        => Ok(await _visits.GetByPatientAsync(id));

    [HttpPost("visits")]
    public async Task<ActionResult<VisitDto>> SaveVisit(VisitDto visit)
        => Ok(await _visits.SaveAsync(visit));
}`,
  },
  {
    label: 'AngularJS client',
    file: 'patient.service.js',
    lang: 'js',
    code: `// patient.service.js — AngularJS service
app.factory('PatientService', ['$http', function ($http) {
  return {
    getVisits: (id) => $http.get('/api/patients/' + id + '/visits'),
    saveVisit: (visit) => $http.post('/api/visits', visit)
  };
}]);

// visits.controller.js — data binding
app.controller('VisitsCtrl', ['PatientService', function (PatientService) {
  const vm = this;
  vm.loading = true;
  PatientService.getVisits(vm.patientId)
    .then((res) => { vm.visits = res.data; })
    .finally(() => { vm.loading = false; });
}]);`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'EHNOTE Softlabs Pvt. Ltd.',
    location: 'Hyderabad, India',
    period: '2+ years · Present',
    summary:
      'Full stack development on an ophthalmology healthcare product — EHR, EMR, ASC, Biller and CRM modules — and on patient engagement applications, with AngularJS and Angular on the frontend and ASP.NET Core Web APIs in C# on the backend.',
    groups: [
      {
        title: 'Frontend engineering',
        items: [
          'Built and optimized responsive UI screens for clinical healthcare applications using Angular and AngularJS.',
          'Migrated legacy features from AngularJS to Angular, improving performance and maintainability.',
          'Developed modular, reusable UI components following Angular best practices.',
        ],
      },
      {
        title: 'Backend & API development',
        items: [
          'Built RESTful APIs with ASP.NET Core Web API and C#, implementing business logic for various modules and integrating them with the AngularJS front end.',
          'Integrated Doctor First APIs to improve clinical data interoperability.',
          'Integrated Rcopia to support secure and compliant e-prescribing.',
          'Implemented role-based access control (RBAC) for structured user permissions.',
        ],
      },
      {
        title: 'Quality & delivery',
        items: [
          'Created unit and integration test cases to ensure stability and quality.',
          'Authored technical documentation, module-level design notes and release documentation.',
          'Collaborated with cross-functional teams and provided deployment support during production releases.',
        ],
      },
    ],
    modules: ['Patient Registration', 'Appointment Booking', 'Consultation', 'ASC', 'Settings', 'Admin', 'e-Modules'],
  },
];

export const HEALTHCARE_AREAS: HealthcareArea[] = [
  { title: 'Patient registration & onboarding', icon: 'user', description: 'Registration and intake flows that capture patient data securely.' },
  { title: 'Insurance verification', icon: 'shield', description: 'Capturing and verifying coverage details during intake.' },
  { title: 'Appointment booking', icon: 'calendar', description: 'Provider, calendar and slot selection with real-time availability.' },
  { title: 'Patient payments', icon: 'card', description: 'Bill pay workflows with NMI Payment Gateway integration.' },
  { title: 'E-prescribing', icon: 'form', description: 'Rcopia integration for secure, compliant e-prescribing.' },
  { title: 'Clinical interoperability', icon: 'link', description: 'Doctor First API integration for clinical data exchange.' },
  { title: 'ASC & ophthalmology', icon: 'pulse', description: 'Patient records, diagnostics, prescriptions and inventory workflows.' },
  { title: 'Access control', icon: 'database', description: 'Role-based access control and secure patient data flow across modules.' },
];

/** Ophthalmology Healthcare Management System (EHNOTE Softlabs) — the featured project. */
export const OPHTHALMOLOGY_WORK: string[] = [
  'REST APIs in ASP.NET Core for data integration with the AngularJS front end',
  'Core modules for prescription and patient management',
  'Interfaces for patient records, diagnostics, appointments and prescriptions',
  'Rcopia integration for secure, compliant e-prescribing',
  'Inventory and stock management with real-time update logic',
  'Role-based access control (RBAC) for user permissions',
  'Secure, compliant patient data flow across modules',
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Aditya Engineering College',
    program: 'B.Tech in Mechanical Engineering',
    period: '2019 – 2023',
    location: 'Surampalem, East Godavari',
  },
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'Angular Advanced Development Certification', year: '2025' },
];

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Bhuvanesh M',
  location: 'Chennai, India',
  headline: 'Java Backend Developer | .NET Developer',
  email: 'mbhuvanesh103@gmail.com',
  links: {
    github: 'https://github.com/mbhuvanesh103',
    linkedin: 'https://linkedin.com/in/bhuvaneshm03',
  },
  resumes: [
    {
      id: 'java',
      stack: 'JAVA',
      label: 'Java Developer Resume',
      meta: 'PDF · 1 page',
      href: `${base}resumes/Bhuvanesh-M-Java-Developer-Resume.pdf`,
      download: 'Bhuvanesh-M-Java-Developer-Resume.pdf',
    },
    {
      id: 'dotnet',
      stack: '.NET',
      label: '.NET Developer Resume',
      meta: 'PDF · 1 page',
      href: `${base}resumes/Bhuvanesh-M-DotNet-Developer-Resume.pdf`,
      download: 'Bhuvanesh-M-DotNet-Developer-Resume.pdf',
    },
  ],
  stack: [
    'Java',
    'Spring Boot',
    'Hibernate',
    'REST APIs',
    'PostgreSQL',
    'C#',
    'ASP.NET Core',
    'Entity Framework Core',
    'SQL Server',
    'React.js',
    'JavaScript',
    'Git',
  ],
}

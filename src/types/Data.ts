export interface Basic {
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  phone: string;
  address: string;
  photos: string[];
  resume: string;
}

export interface Social {
  icon: string;
  url: string;
}

export interface Work {
  image: string;
  url: string;
  height: number;
}

export interface About {
  description: string;
  tech: string[];
  works: Work[];
  heading: string;
}

export interface ServiceData {
  icon: string;
  title: string;
}

export interface Project {
  banner: string;
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface Contact {
  icon: string;
  title: string;
  description: string;
  action: string;
}

export interface Data {
  basic: Basic;
  socials: Social[];
  about: About;
  services: ServiceData[];
  projects: Project[];
  contact: Contact[];
}
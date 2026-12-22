import { Github, Instagram, Linkedin } from '@/components/ui/sns-icon';

import { SNSItem } from './app-config-types';

const appConfig = {
  brand: {
    name: 'Dhaboav',
  },
  personal: {
    name: 'Dhammiko Bodhi Avatara',
  },
  snsLink: [
    {
      name: 'Github',
      logo: Github,
      href: 'https://github.com/dhaboav',
    },
    {
      name: 'LinkedIn',
      logo: Linkedin,
      href: 'https://www.linkedin.com/in/dhaboav',
    },
    {
      name: 'Instagram',
      logo: Instagram,
      href: 'https://www.instagram.com/dhaboav',
    },
  ] satisfies SNSItem[],
};

export default appConfig;

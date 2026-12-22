import { ComponentType, SVGProps } from 'react';

export type SNSItem = {
  name: string;
  logo: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

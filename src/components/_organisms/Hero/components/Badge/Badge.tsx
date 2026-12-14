import { Icon, type TIconName } from '@atoms/Icon';

export interface IHeroBadgeProps {
  icon: TIconName;
  label: string;
}

export const Badge = ({ icon, label }: IHeroBadgeProps) => (
  <div className="pointer-events-none absolute top-[-30px] left-[-10px] w-27.5 -rotate-12 lg:top-[-40px] lg:left-[-48px] lg:w-40 [&_svg]:size-full">
    <Icon
      name={icon}
      label={label}
    />
  </div>
);

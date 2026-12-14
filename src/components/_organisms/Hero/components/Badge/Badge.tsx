import { Icon, type TIconName } from '@atoms/Icon';

export interface IHeroBadgeProps {
  icon: TIconName;
  label: string;
}

export const Badge = ({ icon, label }: IHeroBadgeProps) => (
  <div className="absolute top-[-30px] left-[-10px] w-27.5 -rotate-12 sm:top-[-40px] sm:left-[-48px] sm:w-40 [&_svg]:size-full">
    <Icon
      name={icon}
      label={label}
    />
  </div>
);

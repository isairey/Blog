
import { ArrowDownRight, Sparkles } from 'lucide-react';

interface ProfileIntroductionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  showIcon?: boolean;
  className?: string;
}

function ProfileIntroduction({
  eyebrow = 'Conóceme un poco más',
  title = 'Sobre mí',
  description = 'Soy Isaí Reyes, desarrollador Full Stack enfocado en construir soluciones digitales, explorar nuevas tecnologías y convertir ideas en proyectos funcionales.',
  showIcon = true,
  className = '',
}: ProfileIntroductionProps) {
  return (
    <header
      className={`profile-introduction ${className}`.trim()}
      aria-labelledby="profile-title"
    >
      <div className="profile-introduction__eyebrow">
        {showIcon && (
          <Sparkles
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        )}

        <span>{eyebrow}</span>
      </div>

      <div className="profile-introduction__heading">
        <h2
          id="profile-title"
          className="profile-introduction__title"
        >
          {title}
        </h2>

        <ArrowDownRight
          className="profile-introduction__icon"
          size={30}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <p className="profile-introduction__description">
        {description}
      </p>
    </header>
  );
}

export default ProfileIntroduction;

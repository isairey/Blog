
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
      <div className="profile-introduction__top">
        <div className="profile-introduction__eyebrow">
          {showIcon && (
            <Sparkles
              size={17}
              strokeWidth={2.3}
              aria-hidden="true"
            />
          )}

          <span>{eyebrow}</span>
        </div>

        <span className="profile-introduction__index">
          PROFILE / 001
        </span>
      </div>

      <div className="profile-introduction__heading">
        <h2
          id="profile-title"
          className="profile-introduction__title"
        >
          {title}
          <span className="profile-introduction__title-dot">.</span>
        </h2>

        <div className="profile-introduction__icon-wrapper">
          <ArrowDownRight
            className="profile-introduction__icon"
            size={38}
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="profile-introduction__bottom">
        <span className="profile-introduction__accent" />

        <p className="profile-introduction__description">
          {description}
        </p>
      </div>
    </header>
  );
}

export default ProfileIntroduction;

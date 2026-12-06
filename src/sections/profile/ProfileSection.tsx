
import './ProfileSection.css';

import ScrollLinkedRotation from './components/ScrollLinkedRotation';
import ProfileIntroduction from './components/ProfileIntroduction';
import ProfileBiography from './components/ProfileBiography';
import ProfileHighlights from './components/ProfileHighlights';
import ProfileStats from './components/ProfileStats';
import ProfileInterests from './components/ProfileInterests';

function ProfileSection() {
  return (
    <section
      id="profile"
      className="profile-section"
      aria-labelledby="profile-title"
    >
      <div className="profile-section__container">

        {/* Scroll-linked technologies and expertise */}
        <ScrollLinkedRotation />

        {/* Section introduction */}
        <ProfileIntroduction />

        {/* Professional biography */}
        <ProfileBiography />

        {/* Professional highlights */}
        <ProfileHighlights />

        {/* Career statistics */}
        <ProfileStats />

        {/* Personal and technical interests */}
        <ProfileInterests />

      </div>
    </section>
  );
}

export default ProfileSection;

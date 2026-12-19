import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useTeam } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Team.css';

function TeamCard({ member, index }) {
  return (
    <div className={`team-card glass-card fade-up stagger-${index + 1}`}>
      <div className="team-card__avatar-wrap">
        <div className="team-card__avatar" aria-hidden="true">
          {member.avatar}
        </div>
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__role">{member.role}</p>
        <p className="team-card__bio">{member.bio}</p>
        <div className="team-card__social">
          <a href={member.social.linkedin} className="team-card__social-link" aria-label={`${member.name} LinkedIn`} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" size={15} />
          </a>
          <a href={member.social.twitter} className="team-card__social-link" aria-label={`${member.name} Twitter`} target="_blank" rel="noopener noreferrer">
            <Icon name="twitter" size={15} />
          </a>
          <a href={member.social.github} className="team-card__social-link" aria-label={`${member.name} GitHub`} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const containerRef = useStaggerAnimation(0.1);
  const { data: rawTeam, loading, error } = useTeam();
  const { ui, localizeArray } = useI18n();
  const team = localizeArray('team', rawTeam);

  if (!loading && (error || !team || team.length === 0)) return null;

  return (
    <section id="team" className="section team">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="team__header">
          <div className="section-label">{ui.team.label}</div>
          <h2 className="section-title">
            {ui.team.titlePrefix} <span className="gradient-text">{ui.team.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{ui.team.subtitle}</p>
        </div>
        <div ref={containerRef} className="team__grid">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="team-card glass-card team-card--skeleton">
                  <div className="skeleton skeleton--avatar" />
                  <div className="skeleton skeleton--title" style={{ margin: '1rem auto 0.5rem' }} />
                  <div className="skeleton skeleton--line" />
                </div>
              ))
            : team.map((member, i) => (
                <TeamCard key={member.id} member={member} index={i} />
              ))}
        </div>
      </div>
    </section>
  );
}

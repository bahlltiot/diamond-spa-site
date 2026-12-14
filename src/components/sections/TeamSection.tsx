import { getTeam } from '../../lib/contentStore';
import { SectionHeading } from '../ui/SectionHeading';

export function TeamSection() {
  const team = getTeam();

  return (
    <section className="section section--cream" id="team">
      <div className="container">
        <SectionHeading
          eyebrow="Команда"
          title={<>Специалисты, <em>которым доверяют</em></>}
          lead="Команда DIAMOND — это специалисты, которые создают атмосферу заботы и уверенного сервиса."
        />

        {team.length === 0 ? (
          <div className="team-empty" data-reveal>
            <p className="team-empty__title">Информация о специалистах обновляется</p>
            <p className="team-empty__text">Скоро здесь появятся профили команды центра. Актуальный состав можно уточнить у администратора.</p>
          </div>
        ) : (
          <div className="team-grid">
            {team.map((member) => (
              <article className="team-card" key={member.id} data-reveal>
                <div className="team-card__media">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} loading="eager" decoding="async" />
                  ) : (
                    <div className="team-card__placeholder" aria-hidden="true">
                      <span>{member.name ? member.name.charAt(0).toUpperCase() : 'D'}</span>
                    </div>
                  )}
                </div>
                <div className="team-card__body">
                  <p className="team-card__role">{member.role || 'Специалист'}</p>
                  <h3 className="team-card__name">{member.name || 'Имя уточняется'}</h3>
                  {member.description && <p className="team-card__text">{member.description}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

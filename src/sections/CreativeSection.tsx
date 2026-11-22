import { ArrowUpRight, Aperture, Clapperboard, Cuboid } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { creativeCategories } from '../data/projects';

const icons = [Aperture, Clapperboard, Cuboid];

export default function CreativeSection() {
  return (
    <section className="content-section creative-section" id="creative">
      <div className="page-shell">
        <ScrollReveal className="section-topline">
          <SectionHeading
            eyebrow="Beyond the screen"
            number="03"
            title="A creative side, too."
            description="A separate space for visual exploration, including graphic design, editing and three-dimensional work."
          />
          <span className="section-aside-note">DESIGN · MOTION · 3D</span>
        </ScrollReveal>

        <div className="creative-grid">
          {creativeCategories.map((category, index) => {
            const Icon = icons[index];

            return (
              <ScrollReveal
                key={category.id}
                delay={index * 0.1}
                distance={34}
              >
                <Link
                  to={`/creative/${category.id}`}
                  className={`creative-card creative-card-${category.visual}`}
                  id={category.id}
                  aria-label={`Explore ${category.title}`}
                >
                  <div className="creative-art" aria-hidden="true">
                    <div className="creative-art-index">
                      {category.number} / CREATIVE PRACTICE
                    </div>

                    {category.visual === 'graphic' && (
                      <div className="graphic-artwork">
                        <span className="graphic-orbit" />
                        <span className="graphic-type">Aa</span>
                        <span className="graphic-caption">
                          FORM<br />STUDY
                        </span>
                        <span className="graphic-square" />
                      </div>
                    )}

                    {category.visual === 'motion' && (
                      <div className="motion-artwork">
                        <span className="motion-word">MOVE</span>
                        <span className="motion-line motion-line-one" />
                        <span className="motion-line motion-line-two" />
                        <span className="motion-line motion-line-three" />
                        <span className="motion-play">▶</span>
                      </div>
                    )}

                    {category.visual === 'three-d' && (
                      <div className="three-artwork">
                        <span className="three-orbit three-orbit-one" />
                        <span className="three-orbit three-orbit-two" />
                        <span className="three-core" />
                        <span className="three-satellite" />
                      </div>
                    )}

                    <span className="creative-art-icon">
                      <Icon size={17} />
                    </span>
                  </div>

                  <div className="creative-card-info">
                    <div>
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>
                    <span className="creative-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <div className="creative-subcategories">
                    {category.subcategories.map((subcategory) => (
                      <span key={subcategory}>{subcategory}</span>
                    ))}
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="creative-note">
          <span>
            These are category previews. Individual artwork and project
            galleries will be added from the original work.
          </span>
          <a href="#contact">
            Have a creative brief? <ArrowUpRight size={15} />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}

import { ArrowLeft, ArrowUpRight, Aperture, Clapperboard, Cuboid, Layers3 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ScrollReveal from '../../components/ui/ScrollReveal';
import TextReveal from '../../components/ui/TextReveal';
import DriveVideoEmbed from '../../components/media/DriveVideoEmbed';
import { getCreativePage } from '../../data/creativePages';
import '../../styles/creative-pages.css';

const iconByVisual = {
  type: Layers3,
  poster: Aperture,
  motion: Clapperboard,
  flow: Clapperboard,
  blender: Cuboid,
  unreal: Cuboid,
};

function SubcategoryArtwork({ visual, index }: { visual: string; index: number }) {
  return (
    <div className={`creative-gallery-art art-${visual}`} aria-hidden="true">
      <span className="gallery-art-index">STUDY / {String(index + 1).padStart(2, '0')}</span>
      {visual === 'type' && <><span className="type-art-main">Aa</span><span className="type-art-outline">TYPE</span><span className="type-art-line" /></>}
      {visual === 'poster' && <><span className="poster-art-circle" /><span className="poster-art-word">FORM<br />&nbsp;FEEL</span><span className="poster-art-block" /></>}
      {visual === 'motion' && <><span className="motion-art-word">MOVE</span><span className="motion-art-trail" /><span className="motion-art-trail second" /></>}
      {visual === 'flow' && <><span className="flow-art-orbit orbit-a" /><span className="flow-art-orbit orbit-b" /><span className="flow-art-core" /></>}
      {visual === 'blender' && <><span className="blender-art-sphere" /><span className="blender-art-ring" /></>}
      {visual === 'unreal' && <><span className="unreal-art-frame" /><span className="unreal-art-sun" /><span className="unreal-art-horizon" /></>}
      <span className="gallery-art-caption">CREATIVE PRACTICE</span>
    </div>
  );
}

export default function CreativeCategoryPage() {
  const { slug = '' } = useParams();
  const page = getCreativePage(slug);

  if (!page) {
    return (
      <>
        <Navbar />
        <main className="creative-page creative-page-not-found">
          <div className="page-shell">
            <span className="creative-page-eyebrow">CREATIVE PORTFOLIO</span>
            <h1>Category not found.</h1>
            <Link className="creative-back-link" to="/#creative"><ArrowLeft size={16} /> Back to Creative Portfolio</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="creative-page">
        <section className="creative-page-hero">
          <div className="page-shell">
            <ScrollReveal>
              <Link className="creative-back-link" to="/#creative"><ArrowLeft size={15} /> Back to Creative Portfolio</Link>
              <div className="creative-page-kicker"><span>{page.number}</span> / CREATIVE PRACTICE</div>
              <TextReveal as="h1" text={page.title} className="creative-page-title" delay={0.08} stagger={0.085} />
              <p className="creative-page-intro">{page.intro}</p>
              <p className="creative-page-description">{page.description}</p>
              <div className="creative-page-index">
                {page.subcategories.map((item, index) => (
                  <a key={item.id} href={`#${item.id}`}><span>0{index + 1}</span>{item.title}<ArrowUpRight size={13} /></a>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="creative-subcategory-section">
          <div className="page-shell">
            {page.subcategories.map((item, index) => {
              const Icon = iconByVisual[item.visual];
              const videos = item.videos ?? [];
              const galleryCount = item.images?.length ?? 0;
              const previewMeta = videos.length > 0
                ? `${videos.length} video${videos.length === 1 ? '' : 's'}`
                : galleryCount > 0
                  ? `${galleryCount} artwork${galleryCount === 1 ? '' : 's'}`
                  : 'Portfolio gallery';
              return (
                <ScrollReveal key={item.id} delay={index * 0.08}>
                  <article className="creative-subcategory" id={item.id}>
                    <div className="creative-subcategory-copy">
                      <div className="creative-subcategory-kicker"><span>0{index + 1}</span> / CATEGORY</div>
                      <TextReveal as="h2" text={item.title} className="creative-subcategory-title" />
                      <p>{item.description}</p>
                      <div className="creative-tool-tags">
                        {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
                      </div>
                    </div>
                    <div className="creative-subcategory-preview">
                      <SubcategoryArtwork visual={item.visual} index={index} />
                      <div className="creative-preview-footer">
                        <span><Icon size={14} /> {item.title}</span>
                        <span>{previewMeta}</span>
                      </div>
                    </div>
                    {videos.length > 0 && (
                      <div className="creative-video-gallery" aria-label={`${item.title} videos`}>
                        {videos.map((video, videoIndex) => (
                          <article className="creative-video-card" key={video.fileId}>
                            <DriveVideoEmbed fileId={video.fileId} title={video.title} />
                            <div className="creative-video-caption">
                              <span>{String(videoIndex + 1).padStart(2, '0')}</span>
                              <div>
                                <h3>{video.title}</h3><p>{video.description}</p>
                                <a className="creative-video-source" href={`https://drive.google.com/file/d/${encodeURIComponent(video.fileId)}/view`} target="_blank" rel="noreferrer">
                                  Open in Google Drive <ArrowUpRight size={12} />
                                </a>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                    {item.images && item.images.length > 0 && (
                      <div className="creative-image-gallery" aria-label={`${item.title} artwork`}>
                        {item.images.map((image, imageIndex) => (
                          <figure className="creative-image-card" key={image.src}>
                            <a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full-size artwork: ${image.title}`}>
                              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                              <span className="creative-image-open"><ArrowUpRight size={16} /></span>
                            </a>
                            <figcaption>
                              <span>{String(imageIndex + 1).padStart(2, '0')}</span>
                              <h3>{image.title}</h3>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </article>
                </ScrollReveal>
              );
            })}
            {page.slug === '3d-projects' && (
              <div className="creative-gallery-notice creative-gallery-coming-soon" role="status">
                <span>Coming Soon</span>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

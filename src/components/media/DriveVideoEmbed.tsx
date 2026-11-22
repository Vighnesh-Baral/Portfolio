import '../../styles/drive-video.css';

type DriveVideoEmbedProps = {
  fileId: string;
  title: string;
  className?: string;
};

/**
 * Embeds a Google Drive video preview in-place so visitors can watch without
 * navigating away from the portfolio page. The Drive file must be shared as
 * "Anyone with the link" with Viewer access for anonymous playback.
 */
export default function DriveVideoEmbed({ fileId, title, className = '' }: DriveVideoEmbedProps) {
  const previewUrl = `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;

  return (
    <div className={`drive-video-embed ${className}`.trim()}>
      <iframe
        src={previewUrl}
        title={title}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

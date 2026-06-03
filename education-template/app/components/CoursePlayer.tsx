interface Props {
  videoId: string;
  title?: string;
}

export default function CoursePlayer({ videoId, title = "Course preview" }: Props) {
  return (
    <div className="video-wrapper">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

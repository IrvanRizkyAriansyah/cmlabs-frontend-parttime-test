type Props = {
  youtubeLink: string;
};

export default function YouTubeVideo({ youtubeLink }: Props) {
  const videoId = youtubeLink?.split("v=")[1];

  return (
    <div className="relative w-full h-64 md:h-96">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

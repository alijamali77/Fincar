import { forwardRef, useEffect, useState } from 'react';
import styled from '@emotion/styled';
import dynamic from 'next/dynamic';
import Spinner from './Spinner';

// Dynamic import with no SSR
const Video = dynamic(() => import('./Video'), {
  ssr: false
});

const EmbeddedVideo = forwardRef((props, ref) => {
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (props.light) {
      setLoading(false);
    }
  }, [props.light]);

  const onReady = () => {
    if (props.onReady) {
      props.onReady();
    }
    setLoading(false);
  };

  return (
      <VideoWrapper className={props.className}>
        {isClient ? (
            <Video
                url={props.src}
                controls
                width='100%'
                height='100%'
                onEnded={props.onEnded}
                onProgress={props.onProgress}
                onPlaybackRateChange={props.onPlaybackRateChange}
                playbackRate={props.playbackRate}
                light={props.light}
                ref={ref}
                playing={props.playing}
                onPlay={props.onPlay}
                onPause={props.onPause}
                onReady={onReady}
                onClickPreview={() => setLoading(true)}
                onError={() => setLoading(false)}
            />
        ) : (
            <VideoPlaceholder>
              <span>Loading video player...</span>
            </VideoPlaceholder>
        )}
        {loading && isClient && <LoadingSpinner size='48' />}
      </VideoWrapper>
  );
});

EmbeddedVideo.displayName = 'EmbeddedVideo';

export default EmbeddedVideo;

const VideoWrapper = styled.div`
  position: relative;
  width: 100% !important;
  padding-bottom: 56.25%;
  background-color: #f3f4f6;
`;

const LoadingSpinner = styled(Spinner)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
`;

const VideoPlaceholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 14px;
`;
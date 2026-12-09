import {Composition} from 'remotion';
import {ElNoble, FPS, TOTAL_SECONDS} from './ElNoble';

export const Root: React.FC = () => (
  <Composition
    id="ElNoble"
    component={ElNoble}
    durationInFrames={FPS * TOTAL_SECONDS}
    fps={FPS}
    width={1080}
    height={1920}
  />
);

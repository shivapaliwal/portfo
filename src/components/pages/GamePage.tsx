import { MarioGame } from '../MarioGame';

interface GamePageProps {
  onCollectCoin: () => void;
}

export function GamePage({ onCollectCoin }: GamePageProps) {
  return (
    <div className="space-y-6">
      <MarioGame onCollectCoin={onCollectCoin} />
    </div>
  );
}

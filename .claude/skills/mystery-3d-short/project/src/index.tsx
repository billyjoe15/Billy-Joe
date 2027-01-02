import { Composition, registerRoot } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./bridge/Bridge";

registerRoot(() => <Composition id="Short" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />);

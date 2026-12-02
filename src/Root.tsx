import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { StyleCrayon } from "./StyleTests/StyleCrayon";
import { StylePoster } from "./StyleTests/StylePoster";
import { StyleArchive } from "./StyleTests/StyleArchive";
import { StyleCartoon } from "./StyleTests/StyleCartoon";
import { SwitzerlandVideo } from "./Switzerland/Video";
import { StyleToon } from "./StyleTests/StyleToon";
import { SwitzerlandE } from "./SwitzerlandE/Video";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SwitzerlandE"
        component={SwitzerlandE}
        durationInFrames={23880}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Switzerland"
        component={SwitzerlandVideo}
        durationInFrames={23880}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="StyleTests">
        <Composition
          id="StyleE-Toon"
          component={StyleToon}
          durationInFrames={444}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="StyleA-Crayon"
          component={StyleCrayon}
          durationInFrames={444}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="StyleB-SwissPoster"
          component={StylePoster}
          durationInFrames={444}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="StyleC-Archive"
          component={StyleArchive}
          durationInFrames={444}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="StyleD-FlatCartoon"
          component={StyleCartoon}
          durationInFrames={444}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />
    </>
  );
};

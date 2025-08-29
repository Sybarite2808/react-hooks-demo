import { useWindowSize } from "../hooks/useWindowSize";

const WindowSizeInfo = () => {
  const { width, height } = useWindowSize();

  return (
    <div>
      <p>Window: {width}px × {height}px</p>
      <p>{width < 768 ? "Mobile View" : "Desktop View"}</p>
    </div>
  );
};

export default WindowSizeInfo;

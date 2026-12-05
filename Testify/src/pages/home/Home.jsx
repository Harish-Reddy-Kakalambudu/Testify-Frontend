
import { useState, useRef } from "react";

import Header from "./layouts/header/Header";
import Sidebar from "./layouts/sidebar/Sidebar";
import Workspace from "./layouts/workspace/Workspace";

const MIN_WORKSPACE_WIDTH = 920;
const MIN_SIDEBAR_WIDTH = 300;
const INITIAL_SIDEBAR_WIDTH = 300;
const HANDLE_WIDTH = 6;

const Home = () => {
  const [sidebarWidth, setSidebarWidth] = useState(
    INITIAL_SIDEBAR_WIDTH
  );

  const [isResizing, setIsResizing] = useState(false);

  const containerRef = useRef(null);

  // START RESIZING
  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
  };

  // HANDLE DRAGGING
  const handlePointerMove = (event) => {
    if (!isResizing || !containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();

    const containerWidth = containerRect.width;

    const maxSidebarWidth =
      containerWidth - MIN_WORKSPACE_WIDTH - HANDLE_WIDTH;

    const newSidebarWidth =
      containerRect.right - event.clientX;

    const updatedWidth = Math.min(
      Math.max(newSidebarWidth, MIN_SIDEBAR_WIDTH),
      maxSidebarWidth
    );

    setSidebarWidth(updatedWidth);
  };

  // STOP RESIZING
  const handlePointerUp = () => {
    setIsResizing(false);
  };

  // KEYBOARD RESIZING
  const handleKeyDown = (event) => {
    const step = 16;

    const maxSidebarWidth =
      containerRef.current.clientWidth -
      MIN_WORKSPACE_WIDTH -
      HANDLE_WIDTH;

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      setSidebarWidth((prev) =>
        Math.min(maxSidebarWidth, prev + step)
      );
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();

      setSidebarWidth((prev) =>
        Math.max(MIN_SIDEBAR_WIDTH, prev - step)
      );
    }
  };

  return (
    <main className="w-full h-screen flex flex-col overflow-hidden">
      <Header />

      <div
        ref={containerRef}
        className="flex flex-1 min-h-0 min-w-0 w-full overflow-hidden"
      >
        <Workspace />

        {/* RESIZE HANDLE */}
        <div
          role="separator"
          aria-label="Resize workspace and sidebar"
          aria-orientation="vertical"
          aria-valuenow={Math.round(sidebarWidth)}
          aria-valuemin={MIN_SIDEBAR_WIDTH}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="
            group
            w-1 h-full shrink-0
            flex items-center justify-center
            cursor-col-resize
            touch-none select-none
            outline-none
          "
        >
          <div
            className={`
              h-full  transition-all duration-150
              ${
                isResizing
                  ? "w-1.5 bg-primary"
                  : "w-px bg-border group-hover:w-1 group-hover:bg-primary"
              }
            `}
          />
        </div>

        <Sidebar width={sidebarWidth} />
      </div>
    </main>
  );
};

export default Home;

import { useEffect, useRef, useState, type ReactNode } from "react";

type DeferredSectionProps = {
  children: ReactNode;
  minHeight?: number;
};

const DeferredSection = ({ children, minHeight = 360 }: DeferredSectionProps) => {
  const markerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }

    const marker = markerRef.current;
    if (!marker) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" },
    );

    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={markerRef}
      className="deferredSection"
      style={ready ? undefined : { minHeight }}
      aria-hidden={ready ? undefined : true}
    >
      {ready ? children : null}
    </div>
  );
};

export default DeferredSection;
